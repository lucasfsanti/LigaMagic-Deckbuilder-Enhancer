// Renders, from the offline demo (docs/demo/, from `npm run build:demo`), the
// screens that aren't captured by hand on LigaMagic, which blocks automated
// browsers. LigaMagic's own header is not in them:
//   docs/assets/app-grade.jpg, app-carta.jpg  phone screens of the landing
//                                             page's app section
//   store/raw/3-menu.jpg                      a card's menu, for
//                                             store-assets.mjs, site-assets.mjs
// The section's other phone screens, app-decks.jpg and app-lista.jpg, are
// captures of the app itself, with the account's name and the ads left out.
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

/** LigaMagic's font, and no demo header, which stands in for LigaMagic's. */
async function dressUp(page) {
  await page.addStyleTag({ url: "https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,400..800;1,400..800&display=block" });
  await page.addStyleTag({ content: "body { margin: 0; }" });
  await page.locator(".lmde-tab__header").evaluate((el) => el.remove());
  await page.evaluate(() => document.fonts.ready);
}

/** A card's "⋮" menu on a desktop, the size of the captures beside it. */
async function menuShot() {
  const page = await browser.newPage({
    viewport: { width: 1568, height: 731 },
    deviceScaleFactor: 2000 / 1568,
    reducedMotion: "reduce",
  });
  await page.goto(demo);
  await page.waitForTimeout(1000);
  await dressUp(page);
  await page.getByText("Elvish Mystic").first().click({ button: "right" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(repo, "extension/store/raw/3-menu.jpg"), type: "jpeg", quality: 92 });
  await page.close();
}

try {
  await Promise.all([
    menuShot(),
    ...Object.entries(SHOTS).map(async ([name, prepare]) => {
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
      await dressUp(page);
      await prepare(page);
      await page.waitForTimeout(800);
      await page.screenshot({ path: path.join(repo, "docs/assets", `app-${name}.jpg`), type: "jpeg", quality: 80 });
      await context.close();
    }),
  ]);
} finally {
  await browser.close();
}
