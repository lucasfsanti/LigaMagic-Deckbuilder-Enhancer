// "Meus Decks" in LigaMagic's header, on screens of several widths: on
// every page, visible, and touching none of the header's own controls.
import { launchWithFixtures, openPage, waitForDeckbuilder, createReport, ligaMagicShell, fixture, UNRELATED_URL, HOST_ID } from "./lib/fixture-harness.mjs";

const LINK_ID = "lmde-my-decks";
const DECK_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=99002";
const MY_DECKS_URL = "https://www.ligamagic.com.br/?view=dks/decks&myown=1";

// Stand-ins for headers of other shapes; LigaMagic's phone header is not
// recorded, so these cover a roomy one and one with no room by the logo.
const phoneHeader = (logoWidth) => `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0}
  #main-header{background:#ff5a00} .bar{display:flex;align-items:center;height:56px;padding:0 8px;gap:8px}
  .bar i{width:32px;height:32px;background:#fff8;display:block} .bar .icons{margin-left:auto;display:flex;gap:8px}
  .l-header-logo{width:${logoWidth}px;height:32px;background:#fff} .search input{box-sizing:border-box;width:100%;height:36px}</style></head>
  <body><header id="main-header"><div class="bar"><i></i><div class="l-header-logo"></div><div class="icons"><i></i><i></i><i></i></div></div>
  <div class="search"><input></div></header><main>Fórum</main></body></html>`;
// The account, bell, messages and cart icons, spaced as on LigaMagic's
// desktop header (extension/store/raw/1-lista.jpg).
const glyph = (d, right) =>
  `<a href="#" style="position:absolute;top:21px;right:${right}px;height:20px"><svg width="20" height="20" fill="none" stroke="#fff" stroke-width="1.1"><path d="${d}"/></svg></a>`;
const ICONS =
  glyph("M10 1a9 9 0 1 0 .01 0M10 5a3 3 0 1 0 .01 0M4 16c2-5 10-5 12 0", 204) +
  glyph("M4 15h12l-2-3V8a4 4 0 0 0-8 0v4zM8.500 17h3", 72) +
  glyph("M1 4h18v13H1zM1 4l9 7 9-7", 42) +
  glyph("M1 3h3l3 10h9l3-7H5M8 17h1M15 17h1", 0);
const withIcons = (html) => html.replace(/<div class="account">[\s\S]*?<\/div><\/div>/, ICONS);
const PHONE_URL = `${UNRELATED_URL}&phone=1`;
const TIGHT_URL = `${UNRELATED_URL}&phone=2`;

const report = createReport("verify-header-link");
const { context, errors } = await launchWithFixtures({
  pages: {
    [DECK_URL]: withIcons(ligaMagicShell(fixture("ligamagic-deck-own/deck.html"))),
    [UNRELATED_URL]: withIcons(ligaMagicShell("Fórum")),
    [MY_DECKS_URL]: ligaMagicShell("Meus decks"),
    [PHONE_URL]: phoneHeader(90),
    [TIGHT_URL]: phoneHeader(225),
  },
});

const inspect = (page) =>
  page.evaluate((id) => {
    const host = document.getElementById(id);
    if (!host) return undefined;
    const link = host.shadowRoot.querySelector("a");
    const r = link.getBoundingClientRect();
    const covered = [...document.querySelectorAll("#main-header a, #main-header input, #main-header i, #main-header svg, #main-header .l-header-logo")].filter((el) => {
      const b = el.getBoundingClientRect();
      return b.width && b.height && b.left < r.right && b.right > r.left && b.top < r.bottom && b.bottom > r.top;
    }).length;
    const icons = [...document.querySelectorAll("#main-header .col > a, #main-header .icons i")].map((el) => el.getBoundingClientRect());
    const header = document.getElementById("main-header").getBoundingClientRect();
    return {
      placement: host.dataset.placement,
      left: Math.round(r.left),
      top: Math.round(r.top),
      headerHeight: header.height,
      covered,
      besideIcons: icons.some((b) => Math.abs(b.left - r.right - 6) < 1 && Math.abs(b.top + b.height / 2 - r.top - r.height / 2) < 1),
      clickable: document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === host,
      onScreen: r.left >= 0 && r.right <= innerWidth && r.top >= header.top && r.bottom <= header.bottom,
      menu: [...document.querySelectorAll("#main-header .menu-option")].filter((o) => o.getClientRects().length).map((o) => o.textContent.trim()).join(),
      current: link.getAttribute("aria-current"),
    };
  }, LINK_ID);
const good = (s) => s && s.covered === 0 && s.clickable && s.onScreen;

const cases = [
  ["desktop", UNRELATED_URL, 1568, "icon"],
  ["narrow desktop", UNRELATED_URL, 1000, "icon"],
  ["phone", PHONE_URL, 412, "icon"],
  ["phone with no room by the logo", TIGHT_URL, 412, "row"],
];
for (const [label, url, width, expected] of cases) {
  const page = await openPage(context, url);
  await page.setViewportSize({ width, height: 900 });
  await page.waitForTimeout(300);
  const state = await inspect(page);
  report.check(`${label} (${width}px): ${expected}, touching no control`, good(state) && state.placement === expected && state.besideIcons === (expected === "icon"), JSON.stringify(state));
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
await deck.locator(`#${LINK_ID} a`).click();
await deck.waitForURL(MY_DECKS_URL);
await deck.waitForTimeout(300);
report.check("a click opens Meus Decks, where the link is marked", (await inspect(deck))?.current === "page", deck.url());

await context.close();
report.finish(errors);
