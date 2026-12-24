// Renders the phone screens of the public landing page's app section
// (docs/index.html, #app) into docs/assets/app-*.jpg: the deckbuilder as the
// Android app shows it, at a phone's size, with the offline demo's deck
// (docs/demo/, from `npm run build:demo`). LigaMagic's own header is not in
// them: LigaMagic blocks automated browsers.
//
//   npm install --no-save playwright
//   node scripts/app-shots.mjs
//
// Runs headless in Playwright's Chromium.
import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const demo = pathToFileURL(path.join(repo, "docs/demo/index.html")).href;

const SHOTS = {
  lista: async () => {},
  grade: async (page) => {
    await page.getByRole("button", { name: "Exibição" }).click();
    await page.getByRole("radio", { name: "Grade", exact: true }).click();
    await page.getByRole("button", { name: "Exibição" }).click();
  },
  carta: async (page) => {
    await page.getByText("Priest of Titania").first().tap();
  },
};

const browser = await chromium.launch();
try {
  await Promise.all(
    Object.entries(SHOTS).map(async ([name, prepare]) => {
      const context = await browser.newContext({
        viewport: { width: 384, height: 780 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      await page.goto(demo);
      await page.waitForTimeout(1000);
      // The demo's own header, which stands in for LigaMagic's.
      await page.addStyleTag({ content: "body { margin: 0; }" });
      await page.locator(".lmde-tab__header").evaluate((el) => el.remove());
      await prepare(page);
      await page.waitForTimeout(800);
      await page.screenshot({ path: path.join(repo, "docs/assets", `app-${name}.jpg`), type: "jpeg", quality: 80 });
      await context.close();
    }),
  );
} finally {
  await browser.close();
}
