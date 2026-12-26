import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { asksForVerification } from "./verification-page";

const parse = (html: string) => new DOMParser().parseFromString(html, "text/html");
const fixture = (name: string) => parse(readFileSync(path.join(process.cwd(), "test/fixtures", name), "utf8"));

describe("asksForVerification", () => {
  it("recognizes Cloudflare's challenge page", () => {
    expect(asksForVerification(fixture("ligamagic-verification/cloudflare.html"))).toBe(true);
  });

  it.each([
    ["Cloudflare's script, once added", '<script src="/cdn-cgi/challenge-platform/h/g/orchestrate/chl_page/v1?ray=1"></script>'],
    ["Turnstile", '<iframe src="https://challenges.cloudflare.com/cdn-cgi/x"></iframe>'],
    ["reCAPTCHA", '<form><div class="g-recaptcha" data-sitekey="x"></div></form>'],
    ["hCaptcha", '<div class="h-captcha"></div>'],
  ])("recognizes %s", (_name, html) => {
    expect(asksForVerification(parse(html))).toBe(true);
  });

  it.each([
    ["Cloudflare's script on an ordinary page", '<script src="/cdn-cgi/challenge-platform/scripts/jsd/main.js"></script>'],
    ["an invisible reCAPTCHA", '<iframe src="https://www.google.com/recaptcha/api2/anchor?size=invisible"></iframe>'],
  ])("ignores %s", (_name, html) => {
    expect(asksForVerification(parse(html))).toBe(false);
  });

  it.each(["ligamagic-deck-full.html", "ligamagic-deck-mobile.html", "ligamagic-deck-unavailable.html", "ligamagic-unrecognized.html", "ligamagic-editor/editar.html"])(
    "ignores LigaMagic's own page %s",
    (name) => {
      expect(asksForVerification(fixture(name))).toBe(false);
    },
  );
});
