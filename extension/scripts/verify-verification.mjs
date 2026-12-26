// An anti-robot verification in place of LigaMagic's page (Cloudflare's, as
// it answered on 2026-12-26, tokens removed), in a real browser. On the deck's
// address it stays on screen, with nothing of the extension over it, and the
// deckbuilder shows once it is solved. On "Salvar", met in the hidden editor,
// the tab shows it, and the save goes on by itself once it is solved. "Solving"
// here is the page loading again and getting LigaMagic's.
import {
  launchWithFixtures, openPage, deckbuilderShown, waitForDeckbuilder, createReport, fixture, buildDeckPage,
  SAMPLE_DECK_SPEC, DECK_URL, HOST_ID, OPEN_BUTTON_ID,
} from "./lib/fixture-harness.mjs";

const EDITOR_URL = "https://www.ligamagic.com.br/?view=dks/editar&id=1";
const EDIT_LINK = '<div class="menu"><div class="menu-opcoes"><a href="https://www.ligamagic.com.br/?view=dks/editar&amp;id=1">Editar Deck</a></div></div>';
const deck = (name) =>
  buildDeckPage(SAMPLE_DECK_SPEC).replace('<div class="title"><span>Deck</span>', `<div class="title">${EDIT_LINK}<span>${name}</span>`);
const editor = fixture("ligamagic-editor/editar.html").replace(
  "</body>",
  "<script>window.loadTCGCards = function () {}; window.mydecks = { refreshRulesFormat: function () {}, saveValidation: function () { return true; } };</script></body>",
);
// Its script isn't loaded here, so what it would draw is written in.
const verification = fixture("ligamagic-verification/cloudflare.html").replace(
  '<div class="main-content">',
  '<div class="main-content"><h1>www.ligamagic.com.br</h1><p>Confirme que você é humano</p>',
);

const pages = {};
/** Serves `html` at `url`, and at the address Cloudflare's page gives itself, with its token. */
const serve = (url, html) => {
  pages[url] = pages[`${url}&__cf_chl_rt_tk=sample`] = html;
};
/** The verification asked for at `url`: it writes that address in the tab. */
const askAt = (url) => serve(url, verification.replaceAll("/?view=dks/deck\\u0026id=1", url.slice(url.indexOf("/?")).replace("&", "\\u0026")));
askAt(DECK_URL);
askAt(EDITOR_URL);
const report = createReport("verify-verification");
const { context, errors } = await launchWithFixtures({ pages, viewport: { width: 1000, height: 700 } });
const posts = [];
await context.route(/ligamagic\.com\.br\/\?view=dks\/editar&id=1&edt=1/, (route) => {
  posts.push(new URLSearchParams(route.request().postData() ?? ""));
  serve(DECK_URL, deck("Nome novo"));
  return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: `<!doctype html><script>location.replace(${JSON.stringify(DECK_URL)});</script>` });
});

/** What of the extension is over the page, and whether the verification can be seen and clicked. */
const overPage = (page) =>
  page.evaluate(
    (ids) => {
      const box = document.querySelector("h1")?.getBoundingClientRect();
      return {
        shown: ids.filter((id) => document.getElementById(id) && getComputedStyle(document.getElementById(id)).display !== "none"),
        onTop: Boolean(box?.height) && document.elementFromPoint(box.x + 5, box.y + 5)?.tagName === "H1",
      };
    },
    [HOST_ID, OPEN_BUTTON_ID, "commander-500-save-overlay", "commander-500-save-return", "lmde-my-decks"],
  );
const clear = (state) => state.onTop && state.shown.length === 0;

// --- In place of the deck ---
const page = await openPage(context, DECK_URL);
await page.waitForTimeout(1500);
let state = await overPage(page);
report.check("on the deck's address, the verification is on screen with nothing over it", clear(state), JSON.stringify(state));
report.check("the deckbuilder isn't loaded", page.uiRequests.length === 0);
await page.screenshot({ path: "verify-verification-deck.png" });

serve(DECK_URL, deck("Deck"));
await page.reload({ waitUntil: "domcontentloaded" });
await waitForDeckbuilder(page, { enrichment: false });
report.check("once solved, the deckbuilder shows", await deckbuilderShown(page));

// --- On "Salvar" ---
const nameButton = () => page.getByRole("button", { name: /^Mudar o nome do deck/ });
await nameButton().click();
await page.keyboard.type("Nome novo");
await page.keyboard.press("Enter");
const dialogs = [];
page.on("dialog", (dialog) => {
  dialogs.push(dialog.type());
  void dialog.accept();
});
await page.getByRole("button", { name: "Salvar" }).click();
await page.waitForURL(/view=dks\/editar&id=1/, { timeout: 15000 });
await page.waitForTimeout(1000);
state = await overPage(page);
report.check("a verification met while saving is shown in the tab, with nothing over it", clear(state), JSON.stringify(state));
report.check("without the leave-page prompt, and nothing sent yet", dialogs.length === 0 && posts.length === 0, dialogs.join());
await page.screenshot({ path: "verify-verification-save.png" });

serve(EDITOR_URL, editor);
await page.evaluate(() => location.reload());
await page.waitForURL(DECK_URL, { timeout: 15000 });
await waitForDeckbuilder(page, { enrichment: false });
report.check("once solved, the save goes on by itself, once", posts.length === 1 && posts[0].get("deck_nome") === "Nome novo", posts[0]?.get("deck_nome"));
report.check("and the tab is back on the saved deck", (await nameButton().textContent()) === "Nome novo");

// --- Left unsolved ---
askAt(EDITOR_URL);
await page.reload({ waitUntil: "domcontentloaded" });
await waitForDeckbuilder(page, { enrichment: false });
await nameButton().click();
await page.keyboard.type("Outro nome");
await page.keyboard.press("Enter");
await page.getByRole("button", { name: "Salvar" }).click();
await page.waitForURL(/view=dks\/editar&id=1/, { timeout: 15000 });
await page.waitForTimeout(500);
await page.goBack();
await waitForDeckbuilder(page, { enrichment: false });
report.check("going back without solving it keeps the edits", (await nameButton().textContent()) === "Outro nome", await nameButton().textContent());
report.check("ready to save again, nothing sent", posts.length === 1 && (await page.getByRole("button", { name: "Salvar" }).isEnabled()));

await context.close();
report.finish(errors);
