package dev.lucasfsanti.lmdeckenhancer

import android.app.AlertDialog
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageInfo
import android.content.pm.PackageInstaller
import android.content.pm.PackageManager
import android.os.Build
import android.os.SystemClock
import android.provider.Settings
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.pm.PackageInfoCompat
import androidx.core.net.toUri
import java.io.File
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.Executors

/**
 * Updates the app from GitHub Releases, for those who installed the APK from
 * there (the app isn't on the Play Store). Each time the app is opened or
 * comes back to the front, and when the user asks for it (the deck menu's
 * "Procurar atualização"), it asks GitHub for the latest release; when that
 * one is newer and carries an APK, the APK is downloaded in the background and
 * the user is asked to install it. Installing closes the app, so it's never
 * done without asking: the deck may have unsaved edits. Once asked, coming
 * back to the app within [ASK_AGAIN_MS] doesn't ask again.
 *
 * Android only takes an update signed with the installed app's key, so this
 * works between the signed APKs the releases carry. Debug builds, a separate
 * app (applicationIdSuffix ".debug") signed with a debug key, never check.
 */
class AppUpdater(private val activity: ComponentActivity) {
    private val executor = Executors.newSingleThreadExecutor()
    private val folder = File(activity.cacheDir, "updates")
    private var busy = false
    /** The user asked for the check under way, so its outcome is always told. */
    private var askedByUser = false
    /** When the update was last offered (SystemClock.elapsedRealtime), while the app has been open. */
    private var offeredAt: Long? = null
    private var waitingForPermission: File? = null

    /** Back from the "install unknown apps" setting: install if it was allowed. */
    private val unknownAppsSetting = activity.registerForActivityResult(ActivityResultContracts.StartActivityForResult()) {
        val apk = waitingForPermission ?: return@registerForActivityResult
        waitingForPermission = null
        if (activity.packageManager.canRequestPackageInstalls()) {
            install(apk)
        } else {
            toast(R.string.update_permission_denied)
        }
    }

    /** The app was opened, or came back to the front. */
    fun checkOnOpen() {
        val asked = offeredAt
        if (BuildConfig.DEBUG || (asked != null && SystemClock.elapsedRealtime() - asked < ASK_AGAIN_MS)) return
        check()
    }

    /** "Procurar atualização": says what it finds, a failure or nothing new included. */
    fun checkForUser() {
        if (BuildConfig.DEBUG) {
            toast(R.string.update_debug_build)
            return
        }
        askedByUser = true
        toast(R.string.update_checking)
        check()
    }

    private fun check() {
        if (busy) return
        busy = true
        executor.execute {
            var failed = false
            val outcome = try {
                val release = AppUpdates.newerThan(fetchLatest(), BuildConfig.VERSION_CODE)
                if (release == null) {
                    clearDownloads()
                    null
                } else {
                    release to verify(download(release), release)
                }
            } catch (error: Exception) {
                // Offline, GitHub down, an odd APK: never worth crashing the app over.
                DiagnosticsLog.add("update check: $error")
                failed = true
                null
            }
            activity.runOnUiThread {
                busy = false
                val tell = askedByUser
                askedByUser = false
                if (activity.isFinishing || activity.isDestroyed) return@runOnUiThread
                val apk = outcome?.second
                when {
                    outcome != null && apk is ApkCheck.Ready -> offer(outcome.first, apk.apk)
                    outcome != null && apk == ApkCheck.OtherKey -> explainOtherKey(outcome.first)
                    !tell -> Unit
                    failed || apk == ApkCheck.Invalid -> toast(R.string.update_check_failed)
                    else -> toast(activity.getString(R.string.update_none, BuildConfig.VERSION_NAME))
                }
            }
        }
    }

    fun close() {
        executor.shutdownNow()
    }

    private fun offer(release: AppRelease, apk: File) {
        offeredAt = SystemClock.elapsedRealtime()
        AlertDialog.Builder(activity)
            .setTitle(R.string.update_title)
            .setMessage(activity.getString(R.string.update_message, release.version, BuildConfig.VERSION_NAME))
            .setPositiveButton(R.string.update_install) { _, _ -> install(apk) }
            .setNegativeButton(R.string.update_later, null)
            .setNeutralButton(R.string.update_notes) { _, _ ->
                // Back from reading them, the app offers the update again.
                offeredAt = null
                ExternalLinks.open(activity, release.pageUrl)
            }
            .show()
    }

    private fun explainOtherKey(release: AppRelease) {
        offeredAt = SystemClock.elapsedRealtime()
        AlertDialog.Builder(activity)
            .setTitle(R.string.update_title)
            .setMessage(activity.getString(R.string.update_other_key, release.version))
            .setPositiveButton(R.string.update_open_page) { _, _ -> ExternalLinks.open(activity, release.pageUrl) }
            .setNegativeButton(R.string.update_later, null)
            .show()
    }

    /** Hands the APK to Android's package installer, which closes and replaces the app. */
    private fun install(apk: File) {
        if (!activity.packageManager.canRequestPackageInstalls()) {
            waitingForPermission = apk
            toast(R.string.update_allow_source)
            unknownAppsSetting.launch(
                Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, "package:${activity.packageName}".toUri()),
            )
            return
        }
        toast(R.string.update_installing)
        val context = activity.applicationContext
        executor.execute {
            try {
                commit(context, apk)
            } catch (error: Exception) {
                DiagnosticsLog.add("update install: ${error.message}")
                activity.runOnUiThread {
                    Toast.makeText(context, context.getString(R.string.update_failed, error.message ?: ""), Toast.LENGTH_LONG).show()
                }
            }
        }
    }

    private fun commit(context: Context, apk: File) {
        val installer = context.packageManager.packageInstaller
        val params = PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL).apply {
            setAppPackageName(context.packageName)
            setSize(apk.length())
            // The app updating itself: Android 12+ may skip its confirmation
            // screen. When it still wants one, UpdateResultReceiver shows it.
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED)
            }
        }
        val sessionId = installer.createSession(params)
        try {
            installer.openSession(sessionId).use { session ->
                apk.inputStream().use { input ->
                    session.openWrite("app.apk", 0, apk.length()).use { output ->
                        input.copyTo(output)
                        session.fsync(output)
                    }
                }
                // Mutable: the installer adds the outcome to it.
                val flags = PendingIntent.FLAG_UPDATE_CURRENT or
                    (if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) PendingIntent.FLAG_MUTABLE else 0)
                val result = PendingIntent.getBroadcast(
                    context,
                    sessionId,
                    Intent(context, UpdateResultReceiver::class.java),
                    flags,
                )
                session.commit(result.intentSender)
            }
        } catch (error: Exception) {
            installer.abandonSession(sessionId)
            throw error
        }
    }

    private fun fetchLatest(): AppRelease? {
        val connection = open(AppUpdates.LATEST_RELEASE_URL)
        connection.setRequestProperty("Accept", "application/vnd.github+json")
        try {
            return when (val status = connection.responseCode) {
                HttpURLConnection.HTTP_OK -> AppUpdates.parseRelease(connection.inputStream.bufferedReader().use { it.readText() })
                // No release published yet.
                HttpURLConnection.HTTP_NOT_FOUND -> null
                else -> throw IOException("GitHub answered $status")
            }
        } finally {
            connection.disconnect()
        }
    }

    /** The release's APK, from an earlier download when it's already here. */
    private fun download(release: AppRelease): File {
        folder.mkdirs()
        val apk = File(folder, release.apkName)
        folder.listFiles()?.filter { it != apk }?.forEach(File::delete)
        if (apk.isFile && (release.apkSize < 0 || apk.length() == release.apkSize)) return apk
        val partial = File(folder, "${release.apkName}.part")
        val connection = open(release.apkUrl)
        try {
            if (connection.responseCode != HttpURLConnection.HTTP_OK) {
                throw IOException("download answered ${connection.responseCode}")
            }
            connection.inputStream.use { input -> partial.outputStream().use { input.copyTo(it) } }
        } finally {
            connection.disconnect()
        }
        if (release.apkSize >= 0 && partial.length() != release.apkSize) {
            partial.delete()
            throw IOException("download incomplete: ${partial.length()} of ${release.apkSize} bytes")
        }
        if (!partial.renameTo(apk)) throw IOException("could not keep the download")
        return apk
    }

    private fun clearDownloads() {
        folder.listFiles()?.forEach(File::delete)
    }

    private fun open(url: String): HttpURLConnection =
        (URL(url).openConnection() as HttpURLConnection).apply {
            connectTimeout = 15_000
            readTimeout = 30_000
            instanceFollowRedirects = true
            setRequestProperty("User-Agent", "LigaMagicDeckbuilderEnhancer-Android/${BuildConfig.VERSION_NAME}")
        }

    private sealed interface ApkCheck {
        data class Ready(val apk: File) : ApkCheck
        /** Signed with a key other than the installed app's: Android would refuse it. */
        data object OtherKey : ApkCheck
        data object Invalid : ApkCheck
    }

    /** Whether the downloaded file is this app, newer, and signed with the installed app's key. */
    private fun verify(apk: File, release: AppRelease): ApkCheck {
        val packageManager = activity.packageManager
        val info = archiveInfo(packageManager, apk)
        if (info == null || info.packageName != activity.packageName ||
            PackageInfoCompat.getLongVersionCode(info) <= BuildConfig.VERSION_CODE
        ) {
            DiagnosticsLog.add("update ${release.version}: the APK isn't a newer version of this app")
            apk.delete()
            return ApkCheck.Invalid
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            val signers = info.signingInfo?.apkContentsSigners
            if (signers != null && signers.none { packageManager.hasSigningCertificate(activity.packageName, it.toByteArray(), PackageManager.CERT_INPUT_RAW_X509) }) {
                return ApkCheck.OtherKey
            }
        }
        return ApkCheck.Ready(apk)
    }

    private fun archiveInfo(packageManager: PackageManager, apk: File): PackageInfo? =
        when {
            Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU ->
                packageManager.getPackageArchiveInfo(
                    apk.path,
                    PackageManager.PackageInfoFlags.of(PackageManager.GET_SIGNING_CERTIFICATES.toLong()),
                )
            Build.VERSION.SDK_INT >= Build.VERSION_CODES.P ->
                packageManager.getPackageArchiveInfo(apk.path, PackageManager.GET_SIGNING_CERTIFICATES)
            else -> packageManager.getPackageArchiveInfo(apk.path, 0)
        }

    private fun toast(message: Int) {
        toast(activity.getString(message))
    }

    private fun toast(message: String) {
        Toast.makeText(activity, message, Toast.LENGTH_LONG).show()
    }

    companion object {
        const val ASK_AGAIN_MS = 60L * 60 * 1000
    }
}
