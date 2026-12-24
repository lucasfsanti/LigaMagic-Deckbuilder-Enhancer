/**
 * "Meus Decks" in LigaMagic's header (`#main-header`), on every LigaMagic
 * page, beside the logo: the way back to the user's deck list. A plain link,
 * so opening it in a new tab and the leave-page confirmation of an unsaved
 * deck work as usual. Logged out, it goes to LigaMagic's login page.
 *
 * It must never cover or push LigaMagic's own controls, and the header's
 * layout changes with the screen, so the room is measured, and the fullest
 * of these that fits is shown:
 *
 * 1. full, on large screens: LigaMagic's logo, then the link with its icon;
 * 2. symbol, from tablets on: only LigaMagic's "L", still the home link, in the logo's place;
 * 3. compact: the "L", then the link as its icon alone, the extension's logo;
 * 4. row: the logo as it was, the link on a row at the end of the header.
 */

export const HEADER_LINK_HOST_ID = "lmde-my-decks";
/** The user's own deck list; without `myown`, `dks/decks` lists everyone's decks. */
export const MY_DECKS_URL = "https://www.ligamagic.com.br/?view=dks/decks&myown=1";
const LOGIN_URL = "https://www.ligamagic.com.br/?view=logar";
const HOME_URL = "https://www.ligamagic.com.br/";

/** Between the links and the header's controls. */
const GAP = 12;
/** Between the logo and the link. */
const LOGO_GAP = 10;
/** From this width on, LigaMagic shows its desktop header. */
const LARGE_SCREEN = 992;
/** Narrower than this is a phone, where the header's icons leave little room. */
const TABLET = 768;
/**
 * How far left of its place the logo may start on a large screen, for the
 * link to fit before the search box. Never on a small one: the menu button
 * is there, and it isn't among the header's elements that can be measured.
 */
const MAX_SHIFT = 60;

// The wordmark is hidden in place, so the header keeps its layout.
const HIDDEN_LOGO_ATTRIBUTE = "data-lmde-logo-hidden";
const PAGE_STYLE_ID = "lmde-header-link-style";
const PAGE_CSS = `[${HIDDEN_LOGO_ATTRIBUTE}] > :not(#${HEADER_LINK_HOST_ID}), [${HIDDEN_LOGO_ATTRIBUTE}] > :not(#${HEADER_LINK_HOST_ID}) * { visibility: hidden !important; }`;

// Free: absolute with no offsets, so it takes no space and starts from the
// same spot whichever ancestor is positioned (page-chrome.ts positions the
// header while the deckbuilder shows). The links move by `transform`.
const LINK_CSS = `
:host { all: initial; display: block; position: absolute; width: 0; height: 0; }
:host([data-placement="row"]) { position: static; width: auto; height: auto; background: #f05400; }
nav { display: inline-flex; align-items: center; gap: ${LOGO_GAP}px; height: 32px; }
a { color: #ffffff; text-decoration: none; cursor: pointer; }
a:focus-visible { outline: 2px solid #ffffff; outline-offset: 2px; }
.home, svg { display: block; flex: none; }
.decks { display: flex; align-items: center; gap: 6px; }
.decks { font: 600 14px/20px "Open Sans", -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; white-space: nowrap; }
.decks:hover span { text-decoration: underline; text-underline-offset: 3px; }
:host([data-placement="row"]) nav { display: flex; justify-content: center; }
:host([data-placement="full"]) .home, :host([data-placement="row"]) .home { display: none; }
:host([data-placement="compact"]) .decks span { display: none; }
:host([data-placement="compact"]) .decks svg { width: 28px; height: 28px; }
`;

/**
 * LigaMagic's own symbol, the "L" and its ring, from the site's icon
 * (www.lmcorp.com.br/arquivos/img/favicon/tcg_1/icon.svg) without its circle:
 * the header's orange shows through the gaps.
 */
const SYMBOL = `<svg width="32" height="32" viewBox="84 84 344 344" aria-hidden="true"><path fill="#ffffff" fill-rule="evenodd" d="M134.9,340.1c4.2-8.3,8.2-16.3,12.2-24.3c6-11.9,11.8-23.8,18-35.6c1.5-2.8,1.1-4.7-0.9-7c-17.2-19.7-32.4-41-45.4-63.6c-13.4-23.4-24-47.9-27.2-74.9c-1.9-15.8,1-30.7,13.5-42c7.6-6.9,17.2-9.3,27.2-9.6c20.2-0.6,39.2,4.7,57.5,12.6c31.8,13.6,59.4,33.8,86.1,55.3c31.3,25.2,59.5,54,84.3,85.7c18.5,23.6,35.2,48.4,47.4,75.9c8.3,18.8,14.2,38.2,13.7,59.3c-0.6,23.9-16.2,40.3-40.3,41.1c-20.2,0.7-39.2-4.6-57.6-12.4c-32.3-13.8-60.4-34.1-87.2-56.3c-3.1-2.7-7.1-4.2-11.2-4.1c-28.5,0.2-57,0.1-85.5,0.1C138.2,340.3,136.9,340.2,134.9,340.1zM258,340.3c11.7,0,23.7-0.3,35.6,0.1c4.8,0.2,7.4-1.2,9.5-5.7c5.2-11.3,11-22.3,17-34.2H209.8c5.5-10.8,10.5-20.9,15.6-30.9c14.3-28.3,28.7-56.6,43-84.9c4-7.8,8-15.7,11.9-23.6c1.3-2.8,2.2-2.3,4.2-0.6c20.8,17.5,40,36.6,57.6,57.3c19.4,22.9,36.9,47.1,50.4,73.9c10.5,20.8,18.5,42.4,16.7,66.4c-1.4,18.3-14.6,31.5-32.8,32.9c-20.5,1.7-39.5-4-57.9-12.2c-21.5-9.6-40.9-22.7-59.8-36.6C258,342,257.6,341.2,258,340.3C258,340.4,258,340.3,258,340.3zM174.1,261.5c-21.5-26.7-40.9-53.8-53-85.4c-5.3-13.8-8.7-27.9-8.4-42.8c0.4-24.5,14.5-38.7,39-38.8c18.6-0.1,36.1,5.3,52.9,13c26,12,49.1,28.4,71.2,46.4c0.2,0.2,0.3,0.5,0.7,1.5h-15.4c-9.7,0-19.3,0.1-29-0.1c-2.9,0-4.4,0.8-5.8,3.4c-14.4,28.5-28.8,56.9-43.2,85.3C180.2,249.6,177.4,255.2,174.1,261.5z"/></svg>`;

/** The extension's logo (assets/icon.svg) without its circle, which is the header's own orange. */
const ICON = `<svg width="20" height="20" viewBox="26 16 92 92" fill="#ffffff" aria-hidden="true"><path fill-rule="evenodd" d="M52.93 22H88.93C93.35 22 96.17 25.58 95.23 30L81.2 96C80.26 100.42 75.92 104 71.5 104H35.5C31.08 104 28.26 100.42 29.2 96L43.23 30C44.17 25.58 48.51 22 52.93 22ZM64 40Q64 62 86 62Q64 62 64 84Q64 62 42 62Q64 62 64 40Z"/><path d="M103 18Q103 28 113 28Q103 28 103 38Q103 28 93 28Q103 28 103 18ZM110 46Q110 51 115 51Q110 51 110 56Q110 51 105 51Q110 51 110 46Z"/></svg>`;

export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const FITTED = ["full", "symbol", "compact"] as const;
export type Placement = { kind: (typeof FITTED)[number]; left: number; top: number } | { kind: "row" };

/**
 * The fullest version that fits, `widths` counted from the logo's left edge:
 * inside the header, touching none of its controls, and starting in the
 * logo's place or, on a large screen short of room, a little before it.
 */
export function placeLink(
  header: Box,
  logo: Box | undefined,
  controls: Box[],
  widths: Record<(typeof FITTED)[number], number>,
  height: number,
  screenWidth: number,
): Placement {
  if (!logo) return { kind: "row" };
  const top = (logo.top + logo.bottom - height) / 2;
  const bottom = top + height;
  if (top < header.top || bottom > header.bottom) return { kind: "row" };
  const large = screenWidth >= LARGE_SCREEN;
  for (const kind of FITTED) {
    if (kind === "full" && !large) continue;
    if (kind === "symbol" && screenWidth < TABLET) continue;
    for (let shift = 0; shift <= (large ? MAX_SHIFT : 0); shift += 2) {
      const left = logo.left - shift;
      const right = left + widths[kind];
      // In its own place, the logo is as close to what precedes it as LigaMagic put it.
      const before = shift > 0 ? GAP : 0;
      if (left < header.left + before || right > header.right - GAP) continue;
      const blocked = controls.some((c) => c.right + before > left && c.left - GAP < right && c.bottom > top && c.top < bottom);
      if (!blocked) return { kind, left, top };
    }
  }
  return { kind: "row" };
}

function isVisible(el: Element, box: Box): boolean {
  if (box.right <= box.left || box.bottom <= box.top) return false;
  return el.ownerDocument.defaultView?.getComputedStyle(el).visibility !== "hidden";
}

const CONTROLS = "a, button, input, select, textarea, img, svg, [onclick], [role='button']";

/** Everything in the header the user sees or clicks: its controls, and bare text or icons. */
function visibleControls(header: Element, host: Element, logo: Element | null): Box[] {
  return Array.from(header.querySelectorAll("*"))
    .filter((el) => el !== host && !logo?.contains(el) && !el.contains(logo) && (el.childElementCount === 0 || el.matches(CONTROLS)))
    .map((el) => ({ el, box: el.getBoundingClientRect() }))
    .filter(({ el, box }) => isVisible(el, box))
    .map(({ box }) => box);
}

/** Where "Meus Decks" goes: without a session, the header's login area links to the login page. */
function decksUrl(header: Element): string {
  return header.querySelector('.l-header-login a[href*="view=logar"]') ? LOGIN_URL : MY_DECKS_URL;
}

/** The wordmark itself, whose container may be larger than what it shows. */
function wordmarkBox(logo: Element | null): Box | undefined {
  if (!logo) return undefined;
  for (const el of [logo.querySelector("img, svg, .logo"), logo]) {
    const box = el?.getBoundingClientRect();
    if (el && box && isVisible(el, box)) return box;
  }
  return undefined;
}

export interface HeaderLink {
  readonly host: HTMLElement;
  destroy(): void;
}

/** Adds the link; on a page without LigaMagic's header, does nothing. */
export function createHeaderLink(doc: Document): HeaderLink | undefined {
  const header = doc.getElementById("main-header");
  const view = doc.defaultView;
  if (!header || !view || doc.getElementById(HEADER_LINK_HOST_ID)) return undefined;

  const host = doc.createElement("div");
  host.id = HEADER_LINK_HOST_ID;
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>${LINK_CSS}</style><nav aria-label="Atalhos"><a class="home" title="LigaMagic" aria-label="LigaMagic, página inicial">${SYMBOL}</a><a class="decks" title="Meus Decks" aria-label="Meus Decks">${ICON}<span>Meus Decks</span></a></nav>`;
  const links = root.querySelector("nav")!;
  const link = root.querySelector<HTMLAnchorElement>(".decks")!;
  link.href = decksUrl(header);
  const logo = header.querySelector<HTMLElement>(".l-header-logo");
  const logoHref = logo?.querySelector<HTMLAnchorElement>("a[href]")?.href;
  root.querySelector<HTMLAnchorElement>(".home")!.href = logoHref?.startsWith("https:") ? logoHref : HOME_URL;
  const pageStyle = doc.createElement("style");
  pageStyle.id = PAGE_STYLE_ID;
  pageStyle.textContent = PAGE_CSS;
  (doc.head ?? doc.documentElement).append(pageStyle);
  header.append(host);

  function place(): void {
    // Measured from their resting spot, with the wordmark as LigaMagic shows it.
    // Inside the logo's own element, they follow it if the header moves.
    links.style.transform = "";
    if (logo) {
      logo.style.translate = "";
      logo.removeAttribute(HIDDEN_LOGO_ATTRIBUTE);
      if (host.parentElement !== logo) logo.append(host);
    }
    const wordmark = wordmarkBox(logo);
    const measure = (kind: Placement["kind"]) => {
      host.dataset.placement = kind;
      return links.getBoundingClientRect();
    };
    // How far into the logo's place the link starts, after the whole wordmark.
    const linkOffset = wordmark ? wordmark.right - wordmark.left + LOGO_GAP : 0;
    const widths = {
      full: linkOffset + measure("full").width,
      symbol: measure("symbol").width,
      compact: measure("compact").width,
    };
    const resting = links.getBoundingClientRect();
    const placement = placeLink(
      header!.getBoundingClientRect(),
      wordmark,
      visibleControls(header!, host, logo),
      widths,
      resting.height,
      view!.innerWidth,
    );
    host.dataset.placement = placement.kind;
    if (placement.kind === "row") {
      header!.append(host);
      return;
    }
    const full = placement.kind === "full";
    if (full) logo!.style.translate = `${placement.left - wordmark!.left}px`;
    else logo!.setAttribute(HIDDEN_LOGO_ATTRIBUTE, "");
    // In "full", the logo carries the link along when it moves left.
    const left = full ? wordmark!.left + linkOffset : placement.left;
    links.style.transform = `translate(${left - resting.left}px, ${placement.top - resting.top}px)`;
  }

  // Once per frame: the header's size changes with the window, and its
  // images and fonts arrive after the first placement.
  let frame = 0;
  const schedule = () => {
    view.cancelAnimationFrame(frame);
    frame = view.requestAnimationFrame(place);
  };
  place();
  view.addEventListener("resize", schedule);
  view.addEventListener("load", schedule);
  void doc.fonts?.ready.then(schedule);

  return {
    host,
    destroy() {
      view.cancelAnimationFrame(frame);
      view.removeEventListener("resize", schedule);
      view.removeEventListener("load", schedule);
      logo?.removeAttribute(HIDDEN_LOGO_ATTRIBUTE);
      if (logo) logo.style.translate = "";
      pageStyle.remove();
      host.remove();
    },
  };
}
