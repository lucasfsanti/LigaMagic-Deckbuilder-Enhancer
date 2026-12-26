// Recognizes a page that asks for an anti-robot verification in place of the
// one LigaMagic would show. It is only recognized, to leave it on screen for
// the user to solve: the extension never touches or answers it.

/**
 * Cloudflare's full-page challenge ("Um momento…"), served at the address
 * asked for (live page, 2026-12-26). Not any `/cdn-cgi/challenge-platform/`
 * script: Cloudflare also adds one to ordinary pages, without `orchestrate`.
 */
const CLOUDFLARE_CHALLENGE = [
  'script[src*="/cdn-cgi/challenge-platform/"][src*="/orchestrate/"]',
  "#challenge-error-text",
  "#challenge-form",
].join(",");

/** A captcha the user answers; an invisible one, which asks for nothing, doesn't count. */
const CAPTCHA = [
  '.g-recaptcha:not([data-size="invisible"])',
  '.h-captcha:not([data-size="invisible"])',
  ".cf-turnstile",
  'iframe[src*="/recaptcha/"]:not([src*="size=invisible"])',
  'iframe[src*="hcaptcha.com"]:not([src*="size=invisible"])',
  'iframe[src*="challenges.cloudflare.com"]',
].join(",");

/**
 * Whether `doc` shows an anti-robot verification. A page can have a captcha
 * besides its content (a login dialog), so ask only once the content looked
 * for (the deck, the editor's form) isn't there.
 */
export function asksForVerification(doc: Document): boolean {
  if (doc.querySelector(`${CLOUDFLARE_CHALLENGE},${CAPTCHA}`)) return true;
  return [...doc.querySelectorAll("script:not([src])")].some((script) => script.textContent?.includes("_cf_chl_opt"));
}
