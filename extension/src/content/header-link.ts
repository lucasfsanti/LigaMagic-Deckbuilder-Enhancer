/**
 * "Meus Decks" in LigaMagic's header (`#main-header`), on every LigaMagic
 * page: the way back to the user's deck list. LigaMagic's wordmark gives way
 * to its "L" symbol alone, still the link to the home page, and "Meus Decks"
 * sits beside it, in the space that frees. Both are plain links, so opening
 * them in a new tab and the leave-page confirmation of an unsaved deck work
 * as usual.
 *
 * It must never cover or push LigaMagic's own controls, and the header's
 * layout changes with the screen, so the place is measured. Where the two
 * don't fit, the wordmark stays and the link takes a row at the end of the
 * header.
 *
 * On large screens the main menu gets it too, right after its "Decks".
 */

export const HEADER_LINK_HOST_ID = "lmde-my-decks";
export const MY_DECKS_URL = "https://www.ligamagic.com.br/?view=dks/decks&myown=1";
const HOME_URL = "https://www.ligamagic.com.br/";

/** Between the links and the header's controls. */
const GAP = 6;
/** How far left of the wordmark's place the links may start, to fit a small screen. */
const MAX_SHIFT = 60;

// The wordmark is hidden in place, so the header keeps its layout.
const HIDDEN_LOGO_ATTRIBUTE = "data-lmde-logo-hidden";
const PAGE_STYLE_ID = "lmde-header-link-style";
const PAGE_CSS = `[${HIDDEN_LOGO_ATTRIBUTE}], [${HIDDEN_LOGO_ATTRIBUTE}] * { visibility: hidden !important; }`;

// Free: absolute with no offsets, so it takes no space and starts from the
// same spot whichever ancestor is positioned (page-chrome.ts positions the
// header while the deckbuilder shows). The links move by `transform`.
const LINK_CSS = `
:host { all: initial; display: block; position: absolute; width: 0; height: 0; }
:host([data-placement="row"]) { position: static; width: auto; height: auto; background: #f05400; }
nav { display: inline-flex; align-items: center; gap: 10px; height: 32px; }
a { color: #ffffff; text-decoration: none; cursor: pointer; }
a:focus-visible { outline: 2px solid #ffffff; outline-offset: 2px; }
.home, svg { display: block; flex: none; }
.decks { font: 600 14px/20px "Open Sans", -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; white-space: nowrap; }
.decks:hover, .decks[aria-current] { text-decoration: underline; text-underline-offset: 3px; }
:host([data-placement="row"]) nav { display: flex; justify-content: center; }
:host([data-placement="row"]) .home { display: none; }
`;

/** LigaMagic's "L" and its ring, redrawn from the wordmark, which only exists whole. */
const SYMBOL = `<svg width="32" height="32" viewBox="62 45 190 190" fill="#ffffff" aria-hidden="true"><path fill-rule="evenodd" d="M78.9 55.2A116 43 47 1 1 237.1 224.8A116 43 47 1 1 78.9 55.2ZM86.7 59.3A109 38 47 1 1 235.3 218.7A109 38 47 1 1 86.7 59.3Z"/><path d="M143 94H174L141 172H194L185 194H96L101 182L109 178Z"/></svg>`;

export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export type Placement = { kind: "logo"; left: number; top: number } | { kind: "row" };

/**
 * Where the links go: from the wordmark's left edge, or a little before it
 * where they wouldn't fit otherwise, inside the header and touching none of
 * its controls.
 */
export function placeLink(
  header: Box,
  logo: Box | undefined,
  controls: Box[],
  size: { width: number; height: number },
): Placement {
  if (!logo) return { kind: "row" };
  const top = (logo.top + logo.bottom - size.height) / 2;
  const bottom = top + size.height;
  if (top < header.top || bottom > header.bottom) return { kind: "row" };
  for (let left = logo.left; left >= logo.left - MAX_SHIFT; left -= 2) {
    const right = left + size.width;
    if (left < header.left + GAP || right > header.right - GAP) continue;
    const blocked = controls.some((c) => c.right + GAP > left && c.left - GAP < right && c.bottom > top && c.top < bottom);
    if (!blocked) return { kind: "logo", left, top };
  }
  return { kind: "row" };
}

/** The user's own deck list; without `myown`, `dks/decks` lists everyone's decks. */
export function isMyDecksPage(url: URL): boolean {
  return url.searchParams.get("view") === "dks/decks" && url.searchParams.get("myown") === "1";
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

/** From this width on, LigaMagic's main menu is a bar with room for one more option. */
export const MENU_OPTION_MIN_WIDTH = 992;
export const MENU_OPTION_ID = "lmde-my-decks-option";

/**
 * "Meus Decks" after the main menu's "Decks", in LigaMagic's own classes so it
 * looks like the other options. Undefined when the menu has no "Decks".
 */
function createMenuOption(header: Element, current: boolean): { element: HTMLElement; place(): void } | undefined {
  const options = Array.from(header.querySelectorAll<HTMLElement>(".main-menu .menu-option"));
  const optionLink = (option: Element) => option.querySelector<HTMLElement>("a");
  const decks = options.find((option) => optionLink(option)?.textContent?.trim().toLowerCase() === "decks");
  if (!decks) return undefined;

  const element = header.ownerDocument.createElement("div");
  element.id = MENU_OPTION_ID;
  element.className = decks.className;
  const link = header.ownerDocument.createElement("a");
  link.className = optionLink(decks)!.className;
  link.href = MY_DECKS_URL;
  link.textContent = "Meus Decks";
  if (current) {
    link.setAttribute("aria-current", "page");
    link.style.textDecoration = "underline";
  }
  element.append(link);
  element.hidden = true;
  element.style.display = "none";
  decks.after(element);

  const menu = decks.parentElement!;
  const show = (shown: boolean) => {
    element.hidden = !shown;
    element.style.display = shown ? "" : "none";
  };
  /** The menu's height, and whether its options pass its edges. */
  const measure = () => {
    const box = menu.getBoundingClientRect();
    const overflows = [...options, element].some((option) => {
      const o = option.getBoundingClientRect();
      return o.width > 0 && (o.left < box.left - 1 || o.right > box.right + 1);
    });
    return { height: box.height, overflows };
  };
  return {
    element,
    /** Shown only where the menu takes it without wrapping or overflowing. */
    place() {
      show(false);
      const view = header.ownerDocument.defaultView!;
      if (view.innerWidth < MENU_OPTION_MIN_WIDTH || !isVisible(decks, decks.getBoundingClientRect())) return;
      const before = measure();
      show(true);
      const after = measure();
      const sameLine = Math.abs(element.getBoundingClientRect().top - decks.getBoundingClientRect().top) <= 1;
      if (!sameLine || after.height > before.height + 1 || (after.overflows && !before.overflows)) show(false);
    },
  };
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
export function createHeaderLink(doc: Document, url: URL): HeaderLink | undefined {
  const header = doc.getElementById("main-header");
  const view = doc.defaultView;
  if (!header || !view || doc.getElementById(HEADER_LINK_HOST_ID)) return undefined;

  const host = doc.createElement("div");
  host.id = HEADER_LINK_HOST_ID;
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>${LINK_CSS}</style><nav aria-label="Atalhos"><a class="home" title="LigaMagic" aria-label="LigaMagic, página inicial">${SYMBOL}</a><a class="decks">Meus Decks</a></nav>`;
  const links = root.querySelector("nav")!;
  const link = root.querySelector<HTMLAnchorElement>(".decks")!;
  link.href = MY_DECKS_URL;
  const logo = header.querySelector(".l-header-logo");
  const logoHref = logo?.querySelector<HTMLAnchorElement>("a[href]")?.href;
  root.querySelector<HTMLAnchorElement>(".home")!.href = logoHref?.startsWith("https:") ? logoHref : HOME_URL;
  const pageStyle = doc.createElement("style");
  pageStyle.id = PAGE_STYLE_ID;
  pageStyle.textContent = PAGE_CSS;
  (doc.head ?? doc.documentElement).append(pageStyle);
  const current = isMyDecksPage(url);
  if (current) link.setAttribute("aria-current", "page");
  const menuOption = createMenuOption(header, current);
  header.append(host);

  function place(): void {
    menuOption?.place();
    // Measured from their resting spot, with the wordmark as LigaMagic shows it.
    links.style.transform = "";
    logo?.removeAttribute(HIDDEN_LOGO_ATTRIBUTE);
    host.dataset.placement = "logo";
    const resting = links.getBoundingClientRect();
    const placement = placeLink(header!.getBoundingClientRect(), wordmarkBox(logo), visibleControls(header!, host, logo), {
      width: resting.width,
      height: resting.height,
    });
    host.dataset.placement = placement.kind;
    if (placement.kind === "row") return;
    logo!.setAttribute(HIDDEN_LOGO_ATTRIBUTE, "");
    links.style.transform = `translate(${placement.left - resting.left}px, ${placement.top - resting.top}px)`;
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
      menuOption?.element.remove();
      logo?.removeAttribute(HIDDEN_LOGO_ATTRIBUTE);
      pageStyle.remove();
      host.remove();
    },
  };
}
