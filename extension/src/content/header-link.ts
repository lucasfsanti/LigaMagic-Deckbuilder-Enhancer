/**
 * "Meus Decks" in LigaMagic's header (`#main-header`), on every LigaMagic
 * page: the way back to the user's deck list. A plain link, so opening it in
 * a new tab and the leave-page confirmation of an unsaved deck work as usual;
 * logged out, LigaMagic answers it as it answers its own deck-list links.
 *
 * It must never cover or push LigaMagic's own controls, and the header's
 * layout changes with the screen, so the place is measured: an icon like
 * LigaMagic's own (account, notifications, messages, cart), beside them or,
 * with no room there, beside the logo; else a row at the end of the header.
 *
 * On large screens the main menu gets it too, right after its "Decks".
 */

export const HEADER_LINK_HOST_ID = "lmde-my-decks";
export const MY_DECKS_URL = "https://www.ligamagic.com.br/?view=dks/decks&myown=1";

/** Between the link and the header's controls. */
const GAP = 6;
/** The largest a control can be to count as one of the header's icons. */
const ICON_MAX_SIZE = 48;

// Free: absolute with no offsets, so it takes no space and starts from the
// same spot whichever ancestor is positioned (page-chrome.ts positions the
// header while the deckbuilder shows). The link moves by `transform`.
// Styles sit in the shadow root, so LigaMagic's page is not restyled.
const LINK_CSS = `
:host { all: initial; display: block; position: absolute; width: 0; height: 0; }
:host([data-placement="row"]) { position: static; width: auto; height: auto; background: #f05400; }
a {
  display: inline-flex; align-items: center; gap: 6px; box-sizing: border-box; height: 32px; padding: 0 4px;
  font: 600 13px/1 "Open Sans", -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  color: #ffffff; white-space: nowrap; text-decoration: none;
}
a:hover { opacity: 0.8; }
a:focus-visible { outline: 2px solid #ffffff; outline-offset: -2px; }
a[aria-current] { box-shadow: inset 0 -2px #ffffff; }
svg { flex: none; }
:host([data-placement="icon"]) span { display: none; }
:host([data-placement="row"]) a { display: flex; justify-content: center; }
`;

const ICON = `<svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" aria-hidden="true"><rect x="6.5" y="2" width="9" height="12" rx="1.5"/><path d="M6.5 4.5 3.6 5.3a1.2 1.2 0 0 0-.8 1.5l2.4 8.3a1.2 1.2 0 0 0 1.5.8l4.6-1.3"/></svg>`;

export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export type Placement = { kind: "icon"; left: number; top: number } | { kind: "row" };

/**
 * Where the link goes: left of the header's icons, the rightmost with room
 * first, then right or left of the logo; the first spot inside the header
 * that touches none of its controls. The icons are the small controls right
 * of the logo, on its line.
 */
export function placeLink(
  header: Box,
  logo: Box | undefined,
  controls: Box[],
  size: { width: number; height: number },
): Placement {
  if (!logo) return { kind: "row" };
  const icons = controls
    .filter(
      (c) =>
        c.left >= logo.right &&
        c.top < logo.bottom &&
        c.bottom > logo.top &&
        c.right - c.left <= ICON_MAX_SIZE &&
        c.bottom - c.top <= ICON_MAX_SIZE,
    )
    .sort((a, b) => b.left - a.left);
  const spots = [
    ...icons.map((c) => ({ beside: c, left: c.left - GAP - size.width })),
    { beside: logo, left: logo.right + GAP },
    { beside: logo, left: logo.left - GAP - size.width },
  ];
  for (const { beside, left } of spots) {
    const top = (beside.top + beside.bottom - size.height) / 2;
    const right = left + size.width;
    const bottom = top + size.height;
    if (left < header.left + GAP || right > header.right - GAP || top < header.top || bottom > header.bottom) continue;
    const blocked = [...controls, logo].some(
      (c) => c.right + GAP > left && c.left - GAP < right && c.bottom > top && c.top < bottom,
    );
    if (!blocked) return { kind: "icon", left, top };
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
  root.innerHTML = `<style>${LINK_CSS}</style><a>${ICON}<span>Meus Decks</span></a>`;
  const link = root.querySelector("a")!;
  link.href = MY_DECKS_URL;
  link.title = "Meus Decks";
  link.setAttribute("aria-label", "Meus Decks");
  const current = isMyDecksPage(url);
  if (current) link.setAttribute("aria-current", "page");
  const menuOption = createMenuOption(header, current);
  header.append(host);

  function place(): void {
    menuOption?.place();
    // Measured from its resting spot.
    link.style.transform = "";
    host.dataset.placement = "icon";
    const icon = link.getBoundingClientRect();
    const logo = header!.querySelector(".l-header-logo");
    const logoBox = logo?.getBoundingClientRect();
    const placement = placeLink(
      header!.getBoundingClientRect(),
      logo && logoBox && isVisible(logo, logoBox) ? logoBox : undefined,
      visibleControls(header!, host, logo),
      { width: icon.width, height: icon.height },
    );
    host.dataset.placement = placement.kind;
    if (placement.kind === "row") return;
    link.style.transform = `translate(${placement.left - icon.left}px, ${placement.top - icon.top}px)`;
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
      host.remove();
    },
  };
}
