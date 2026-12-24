// "Meus Decks" in LigaMagic's header, on screens of several widths: on
// every page, visible, and touching none of the header's own controls.
import { launchWithFixtures, openPage, waitForDeckbuilder, createReport, ligaMagicShell, fixture, UNRELATED_URL, HOST_ID } from "./lib/fixture-harness.mjs";

const LINK_ID = "lmde-my-decks";
const DECK_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=99002";
const MY_DECKS_URL = "https://www.ligamagic.com.br/?view=dks/decks&myown=1";

// LigaMagic's phone header, laid out from a screenshot of the app (384px wide):
// the menu button right before the logo, outside the header's own elements.
const appHeader = `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0}
  #main-header{background:#ff5a00;height:100px;position:relative} #main-header>*,#menu-button{position:absolute}
  .l-header-logo{left:46px;top:12px} .l-header-logo img{display:block;width:72px;height:30px} i{top:14px;height:22px;background:#fff8}
  #menu-button{left:10px;top:18px;width:24px;height:18px;background:repeating-linear-gradient(#fff 0 3px,transparent 3px 7px)}
  input{left:10px;top:53px;width:364px;height:40px;box-sizing:border-box}</style></head>
  <body><header id="main-header"><div class="l-header-logo"><a href="/?view=home"><img src="//www.lmcorp.com.br/arquivos/img/assets/logo_tcg_1.png"></a></div>
  <i style="left:220px;width:22px"></i><i style="left:253px;width:16px"></i><i style="left:284px;width:22px"></i><i style="left:334px;width:22px"></i><input></header>
  <a id="menu-button"></a><main>Meus decks</main></body></html>`;
const APP_URL = `${UNRELATED_URL}&header=app`;
// Stand-ins for tighter headers.
const phoneHeader = (icons, logoWidth = 90) => `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0}
  #main-header{background:#ff5a00} .bar{display:flex;align-items:center;height:56px;padding:0 8px;gap:8px}
  .bar i{width:32px;height:32px;background:#fff8;display:block} .bar .icons{margin-left:auto;display:flex;gap:8px}
  .bar>*,.bar i{flex:none} .l-header-logo{width:${logoWidth}px;height:32px;background:#fff8} .search input{box-sizing:border-box;width:100%;height:36px}</style></head>
  <body><header id="main-header"><div class="bar"><i></i><div class="l-header-logo"><span class="mark"></span></div><div class="icons">${"<i></i>".repeat(icons)}</div></div>
  <div class="search"><input></div></header><main>Fórum</main></body></html>`;
// The header bar as LigaMagic serves it, with the layout of its desktop page
// (extension/store/raw/1-lista.jpg) in place of its stylesheet.
const realHeader = `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;font:13px sans-serif}
  #main-header{background:#ff5a00;height:103px} .container{width:940px;margin:auto;display:flex;position:relative;height:62px;align-items:center}
  .container>div:first-child{display:flex;align-items:center} .l-header-logo{margin-right:80px} .l-header-logo img{display:block;width:72px;height:30px}
  .l-header-search-form{display:flex;width:460px;height:32px} .l-header-topbar .row,.dropdown{display:flex;gap:8px;align-items:center}</style></head>
  <body><header id="main-header">${fixture("ligamagic-header-logged-out.html")}</header><main>Fórum</main></body></html>`;
const REAL_URL = `${UNRELATED_URL}&header=real`;
const phoneUrl = (icons) => `${UNRELATED_URL}&phone=${icons}`;

const report = createReport("verify-header-link");
const { context, errors } = await launchWithFixtures({
  pages: {
    [DECK_URL]: fixture("ligamagic-deck-own/deck.html"),
    [UNRELATED_URL]: ligaMagicShell("Fórum"),
    [MY_DECKS_URL]: ligaMagicShell("Meus decks"),
    [REAL_URL]: realHeader,
    [APP_URL]: appHeader,
    [phoneUrl(4)]: phoneHeader(4),
    [phoneUrl(6)]: phoneHeader(6),
    [phoneUrl(8)]: phoneHeader(8, 40),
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
    const covered = [...document.querySelectorAll("#menu-button, #main-header a, #main-header input, #main-header i, #main-header svg")].filter((el) => {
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
      // The whole logo or the symbol, one of them alone, linking home.
      logo: getComputedStyle(logo.querySelector("a, .mark")).visibility === "hidden" ? /symbol|compact/.test(host.dataset.placement) && home.getClientRects().length > 0 && home.href === (logo.querySelector("a")?.href ?? "https://www.ligamagic.com.br/") : /full|row/.test(host.dataset.placement),
      text: link.querySelector("span").getClientRects().length > 0,
      clickable: document.elementFromPoint(at.left + at.width / 2, at.top + at.height / 2) === host,
      onScreen: r.left >= 0 && r.right <= innerWidth && r.top >= header.top && r.bottom <= header.bottom,
    };
  }, LINK_ID);
const good = (s) => s && s.logo && s.text === (s.placement !== "compact") && s.covered === 0 && s.clickable && s.onScreen;

const cases = [
  ["desktop", UNRELATED_URL, 1568, "full"],
  ["LigaMagic's own header", REAL_URL, 1568, "full"],
  ["narrow desktop", UNRELATED_URL, 1000, "full"],
  ["LigaMagic's phone header", APP_URL, 384, "symbol"],
  ["phone with less room", phoneUrl(4), 412, "symbol"],
  ["phone with little room", phoneUrl(6), 412, "compact"],
  ["phone with no room", phoneUrl(8), 412, "row"],
];
for (const [label, url, width, expected] of cases) {
  const page = await openPage(context, url);
  await page.setViewportSize({ width, height: 900 });
  await page.waitForTimeout(300);
  const state = await inspect(page);
  report.check(`${label} (${width}px): ${expected}, touching no control`, good(state) && state.placement === expected, JSON.stringify(state));
  if (process.env.LMDE_SHOTS) await page.screenshot({ path: `${process.env.LMDE_SHOTS}/${label.replace(/\W+/g, "-")}.png`, clip: { x: 0, y: 0, width, height: 160 } });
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
report.check("a click opens Meus Decks, where the link still shows", good(await inspect(deck)), deck.url());

await context.close();
report.finish(errors);
