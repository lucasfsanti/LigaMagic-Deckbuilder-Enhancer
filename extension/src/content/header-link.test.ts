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
    ["?view=dks/decks&myown=1", true],
    ["?view=dks/decks", false],
    ["?view=dks/decks&filtro_formato=35", false],
    ["?view=dks/deck&id=1", false],
  ])("%s → %s", (query, expected) => {
    expect(isMyDecksPage(new URL(query, "https://www.ligamagic.com.br/"))).toBe(expected);
  });
});

describe("placeLink", () => {
  const size = { width: 28, height: 32 };
  const box = (left: number, right: number, top = 12, bottom = 44) => ({ left, right, top, bottom });
  const header = (width: number) => box(0, width, 0, 100);
  const logo = box(300, 400);
  const search = box(470, 930);

  it("goes left of the rightmost icon with room, in line with it", () => {
    // Account, bell, messages and cart, as LigaMagic lays them out.
    const icons = [box(1009, 1031, 14, 36), box(1147, 1161, 18, 34), box(1173, 1192, 19, 33), box(1215, 1234, 18, 34)];
    expect(placeLink(header(1568), logo, [search, ...icons], size)).toEqual({ kind: "icon", left: 1113, top: 10 });
  });

  it("goes on to the next icon when something else is there", () => {
    const controls = [search, box(1009, 1031), box(1036, 1144), box(1147, 1161)];
    expect(placeLink(header(1568), logo, controls, size)).toMatchObject({ left: 975 });
  });

  it("goes beside the logo when the icons have no room", () => {
    expect(placeLink(header(412), box(50, 150), [box(8, 40), box(200, 380), box(382, 404)], size)).toMatchObject({ left: 156 });
  });

  it("ignores controls on another line of the header", () => {
    expect(placeLink(header(412), box(50, 150), [box(0, 412, 60, 90), box(200, 230, 60, 90)], size)).toMatchObject({ left: 156 });
  });

  it("takes a row of its own with no room, or no logo", () => {
    expect(placeLink(header(320), box(50, 150), [box(8, 40), box(170, 310)], size)).toEqual({ kind: "row" });
    expect(placeLink(header(320), undefined, [], size)).toEqual({ kind: "row" });
  });
});
