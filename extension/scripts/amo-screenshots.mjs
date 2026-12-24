// Replaces the screenshots of the Firefox Add-ons (AMO) listing with
// store/screenshot-*.png, captions included.
//
//   node scripts/amo-screenshots.mjs
//
// Credentials come from the environment (GitHub secrets in the workflow
// firefox-capturas.yml): AMO_API_KEY and AMO_API_SECRET. The old screenshots
// are deleted only once every new one is up, so a failure never leaves the
// listing without any. The Chrome Web Store has no API for a listing's
// images: there they are replaced by hand, in its dashboard.
import { createHmac, randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SCREENSHOTS } from "./lib/store-screenshots.mjs";

const storeDir = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), "store");
// Overridable so the flow can be exercised against a local mock.
const AMO_API = process.env.AMO_API_BASE ?? "https://addons.mozilla.org";
const ADDON = `${AMO_API}/api/v5/addons/addon/${encodeURIComponent("ligamagic-deckbuilder-enhancer@lucasfsanti")}/`;

function env(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}.`);
  return value;
}

const base64url = (data) => Buffer.from(data).toString("base64url");

/** AMO takes a new short-lived token per request. */
function token() {
  const now = Math.floor(Date.now() / 1000);
  const claims = { iss: env("AMO_API_KEY"), jti: randomUUID(), iat: now, exp: now + 60 };
  const unsigned = `${base64url(JSON.stringify({ alg: "HS256", typ: "JWT" }))}.${base64url(JSON.stringify(claims))}`;
  return `${unsigned}.${createHmac("sha256", env("AMO_API_SECRET")).update(unsigned).digest("base64url")}`;
}

async function amo(method, url, body) {
  const json = body !== undefined && !(body instanceof FormData);
  const response = await fetch(url, {
    method,
    headers: { authorization: `JWT ${token()}`, ...(json ? { "content-type": "application/json" } : {}) },
    body: json ? JSON.stringify(body) : body,
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`${method} ${url} failed: HTTP ${response.status} ${text}`);
  return text ? JSON.parse(text) : undefined;
}

const addon = await amo("GET", ADDON);
const old = addon.previews ?? [];
const locale = addon.default_locale;
console.log(`Firefox Add-ons: ${old.length} screenshot(s) now, ${SCREENSHOTS.length} to upload`);

const uploaded = [];
try {
  for (const [index, { caption }] of SCREENSHOTS.entries()) {
    const name = `screenshot-${index + 1}.png`;
    const form = new FormData();
    form.set("image", new Blob([readFileSync(path.join(storeDir, name))], { type: "image/png" }), name);
    form.set("position", String(index));
    const { id } = await amo("POST", `${ADDON}previews/`, form);
    uploaded.push(id);
    await amo("PATCH", `${ADDON}previews/${id}/`, { caption: { [locale]: caption } });
    console.log(`Uploaded ${name}: ${caption}`);
  }
} catch (error) {
  // Back to how the listing was.
  for (const id of uploaded) await amo("DELETE", `${ADDON}previews/${id}/`).catch(() => undefined);
  throw error;
}
for (const { id } of old) await amo("DELETE", `${ADDON}previews/${id}/`);
console.log(`Removed ${old.length} old screenshot(s)`);
