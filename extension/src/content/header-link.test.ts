import { afterEach, describe, expect, it, vi } from "vitest";
import { createHeaderLink, HEADER_LINK_HOST_ID, isMyDecksPage, MENU_OPTION_ID, MY_DECKS_URL, placeLink } from "./header-link";

const FORUM = new URL("https://www.ligamagic.com.br/?view=forum/home");

afterEach(() => {
  document.body.innerHTML = "";
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("createHeaderLink", () => {
  it("adds one link to the deck list at the end of LigaMagic's header, leaving the rest as it was", () => {
    document.body.innerHTML = '<header id="main-header"><div class="l-header-logo"></div><nav>Artigos</nav></header>';
    const header = document.getElementById("main-header")!;
    const before = header.innerHTML;
    const link = createHeaderLink(document, FORUM)!;

    const anchor = link.host.shadowRoot!.querySelector("a")!;
    expect(header.lastElementChild).toBe(link.host);
    expect(anchor.href).toBe(MY_DECKS_URL);
    expect(anchor.textContent).toBe("Meus Decks");
    expect(anchor.hasAttribute("aria-current")).toBe(false);
    expect(createHeaderLink(document, FORUM)).toBeUndefined();

    link.destroy();
    expect(header.innerHTML).toBe(before);
  });

  it("marks the link on the deck list itself", () => {
    document.body.innerHTML = '<header id="main-header"></header>';
    const link = createHeaderLink(document, new URL(MY_DECKS_URL))!;
    expect(link.host.shadowRoot!.querySelector("a")!.getAttribute("aria-current")).toBe("page");
  });

  it("does nothing on a page without LigaMagic's header", () => {
    document.body.innerHTML = "<main></main>";
    expect(createHeaderLink(document, FORUM)).toBeUndefined();
    expect(document.getElementById(HEADER_LINK_HOST_ID)).toBeNull();
  });
});

describe("the main menu's Meus Decks option", () => {
  const MENU = `<header id="main-header"><div class="main-menu">
    <div class="menu-option"><a>Artigos</a></div><div class="menu-option x"><a class="y">Decks</a></div><div class="menu-option"><a>Fórum</a></div>
  </div></header>`;
  const rect = () => ({ left: 10, right: 50, top: 0, bottom: 20, width: 40, height: 20 }) as DOMRect;

  it("follows Decks on a large screen, in the menu's own classes, and goes on destroy", () => {
    vi.stubGlobal("innerWidth", 1600);
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(rect);
    document.body.innerHTML = MENU;
    const link = createHeaderLink(document, FORUM)!;
    const option = document.getElementById(MENU_OPTION_ID)!;
    expect(option.previousElementSibling?.textContent).toBe("Decks");
    expect(option.className).toBe("menu-option x");
    expect(option.querySelector("a")!.href).toBe(MY_DECKS_URL);
    expect(option.hidden).toBe(false);
    link.destroy();
    expect(document.getElementById(MENU_OPTION_ID)).toBeNull();
  });

  it("stays hidden on a small screen", () => {
    vi.stubGlobal("innerWidth", 412);
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(rect);
    document.body.innerHTML = MENU;
    createHeaderLink(document, FORUM);
    expect(document.getElementById(MENU_OPTION_ID)!.hidden).toBe(true);
  });

  it("is not added to a menu without Decks", () => {
    document.body.innerHTML = '<header id="main-header"><div class="main-menu"><div class="menu-option"><a>Artigos</a></div></div></header>';
    createHeaderLink(document, FORUM);
    expect(document.getElementById(MENU_OPTION_ID)).toBeNull();
  });
});

describe("isMyDecksPage", () => {
  it.each([
    ["?view=dks/decks", true],
    ["?view=dks/decks&filtro_formato=", true],
    ["?view=dks/decks&filtro_formato=35", false],
    ["?view=dks/deck&id=1", false],
  ])("%s → %s", (query, expected) => {
    expect(isMyDecksPage(new URL(query, "https://www.ligamagic.com.br/"))).toBe(expected);
  });
});

describe("placeLink", () => {
  const size = { label: 110, icon: 36, height: 36 };
  const box = (left: number, right: number, top = 10, bottom = 46) => ({ left, right, top, bottom });
  const header = (width: number) => box(0, width, 0, 100);

  it("puts the labelled link right of the logo when it fits", () => {
    expect(placeLink(header(1600), box(300, 400), [box(600, 900)], size)).toEqual({ kind: "label", left: 408, top: 10 });
  });

  it("puts it left of the logo when the search box is close to its right", () => {
    expect(placeLink(header(1600), box(300, 400), [box(470, 900)], size)).toEqual({ kind: "label", left: 182, top: 10 });
  });

  it("shows only the icon where the label doesn't fit", () => {
    expect(placeLink(header(412), box(50, 150), [box(8, 40), box(250, 400)], size)).toEqual({ kind: "icon", left: 158, top: 10 });
  });

  it("shows only the icon when no label size is given (phones)", () => {
    expect(placeLink(header(412), box(50, 150), [], { icon: 36, height: 36 }).kind).toBe("icon");
  });

  it("ignores controls on another line of the header", () => {
    expect(placeLink(header(412), box(50, 150), [box(0, 412, 60, 90)], size).kind).toBe("label");
  });

  it("takes a row of its own with no room beside the logo, or no logo", () => {
    expect(placeLink(header(320), box(50, 150), [box(8, 40), box(170, 310)], size)).toEqual({ kind: "row" });
    expect(placeLink(header(320), undefined, [], size)).toEqual({ kind: "row" });
  });
});
