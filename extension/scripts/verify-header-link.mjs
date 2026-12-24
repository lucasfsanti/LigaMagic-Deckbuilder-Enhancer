// "Meus Decks" in LigaMagic's header, on screens of several widths: on
// every page, visible, and touching none of the header's own controls.
import { launchWithFixtures, openPage, waitForDeckbuilder, createReport, ligaMagicShell, fixture, UNRELATED_URL, HOST_ID } from "./lib/fixture-harness.mjs";

const LINK_ID = "lmde-my-decks";
const DECK_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=99002";
const MY_DECKS_URL = "https://www.ligamagic.com.br/?view=dks/decks&myown=1";

// Stand-ins for headers of other shapes; LigaMagic's phone header is not
// recorded, so these cover a roomy one and one with no room by the logo.
const phoneHeader = (icons) => `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0}
  #main-header{background:#ff5a00} .bar{display:flex;align-items:center;height:56px;padding:0 8px;gap:8px}
  .bar i{width:32px;height:32px;background:#fff8;display:block} .bar .icons{margin-left:auto;display:flex;gap:8px}
  .l-header-logo{width:90px;height:32px;background:#fff} .search input{box-sizing:border-box;width:100%;height:36px}</style></head>
  <body><header id="main-header"><div class="bar"><i></i><div class="l-header-logo"></div><div class="icons">${"<i></i>".repeat(icons)}</div></div>
  <div class="search"><input></div></header><main>Fórum</main></body></html>`;
const PHONE_URL = `${UNRELATED_URL}&phone=1`;
const TIGHT_URL = `${UNRELATED_URL}&phone=2`;

const report = createReport("verify-header-link");
const { context, errors } = await launchWithFixtures({
  pages: {
    [DECK_URL]: fixture("ligamagic-deck-own/deck.html"),
    [UNRELATED_URL]: ligaMagicShell("Fórum"),
    [MY_DECKS_URL]: ligaMagicShell("Meus decks"),
    [PHONE_URL]: phoneHeader(3),
    [TIGHT_URL]: phoneHeader(6),
  },
});

const inspect = (page) =>
  page.evaluate((id) => {
    const host = document.getElementById(id);
    if (!host) return undefined;
    const link = host.shadowRoot.querySelector(".decks");
    const logo = document.querySelector("#main-header .l-header-logo");
    const home = host.shadowRoot.querySelector(".home");
    const row = host.dataset.placement === "row";
    const r = (row ? link : host.shadowRoot.querySelector("nav")).getBoundingClientRect();
    const at = link.getBoundingClientRect();
    const covered = [...document.querySelectorAll("#main-header a, #main-header input, #main-header i, #main-header svg")].filter((el) => {
      if (logo?.contains(el)) return false;
      const b = el.getBoundingClientRect();
      return b.width && b.height && b.left < r.right && b.right > r.left && b.top < r.bottom && b.bottom > r.top;
    }).length;
    const header = document.getElementById("main-header").getBoundingClientRect();
    return {
      placement: host.dataset.placement,
      left: Math.round(r.left),
      top: Math.round(r.top),
      headerHeight: header.height,
      covered,
      // The wordmark and the symbol: exactly one of them shows, linking home.
      logo: getComputedStyle(logo).visibility === "hidden" ? !row && home.getClientRects().length > 0 && home.href === "https://www.ligamagic.com.br/" : row,
      clickable: document.elementFromPoint(at.left + at.width / 2, at.top + at.height / 2) === host,
      onScreen: r.left >= 0 && r.right <= innerWidth && r.top >= header.top && r.bottom <= header.bottom,
      menu: [...document.querySelectorAll("#main-header .menu-option")].filter((o) => o.getClientRects().length).map((o) => o.textContent.trim()).join(),
      current: link.getAttribute("aria-current"),
    };
  }, LINK_ID);
const good = (s) => s && s.logo && s.covered === 0 && s.clickable && s.onScreen;

const cases = [
  ["desktop", UNRELATED_URL, 1568, "logo"],
  ["narrow desktop", UNRELATED_URL, 1000, "logo"],
  ["phone", PHONE_URL, 412, "logo"],
  ["phone with no room by the logo", TIGHT_URL, 412, "row"],
];
for (const [label, url, width, expected] of cases) {
  const page = await openPage(context, url);
  await page.setViewportSize({ width, height: 900 });
  await page.waitForTimeout(300);
  const state = await inspect(page);
  report.check(`${label} (${width}px): ${expected}, touching no control`, good(state) && state.placement === expected, JSON.stringify(state));
  const menu = url === UNRELATED_URL ? "Artigos,Decks,Meus Decks" : "";
  report.check(`${label}: main menu`, state?.menu === menu, state?.menu);
  if (process.env.LMDE_SHOTS) await page.screenshot({ path: `${process.env.LMDE_SHOTS}/${width}-${expected}.png`, clip: { x: 0, y: 0, width, height: 160 } });
  await page.close();
}

const deck = await openPage(context, DECK_URL);
await waitForDeckbuilder(deck, { enrichment: false });
const open = await inspect(deck);
report.check("with the deckbuilder open", good(open), JSON.stringify(open));
if (process.env.LMDE_SHOTS) await deck.screenshot({ path: `${process.env.LMDE_SHOTS}/deck.png`, clip: { x: 0, y: 0, width: 1600, height: 260 } });
await deck.evaluate((id) => document.getElementById(id).shadowRoot.querySelector(".lmde-floating-action").click(), HOST_ID);
const original = await inspect(deck);
report.check("in the same place on the original page", good(original) && original.left === open.left && original.top === open.top, JSON.stringify(original));
await deck.locator(`#${LINK_ID} .decks`).click();
await deck.waitForURL(MY_DECKS_URL);
await deck.waitForTimeout(300);
report.check("a click opens Meus Decks, where the link is marked", (await inspect(deck))?.current === "page", deck.url());

await context.close();
report.finish(errors);
