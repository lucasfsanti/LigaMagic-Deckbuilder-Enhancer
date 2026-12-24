import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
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

    const anchor = link.host.shadowRoot!.querySelector<HTMLAnchorElement>(".decks")!;
    expect(header.lastElementChild).toBe(link.host);
    expect(anchor.href).toBe(MY_DECKS_URL);
    expect(anchor.textContent).toBe("Meus Decks");
    expect(anchor.hasAttribute("aria-current")).toBe(false);
    expect(createHeaderLink(document, FORUM)).toBeUndefined();

    link.destroy();
    expect(header.innerHTML).toBe(before);
  });

  it("puts the L symbol in the wordmark's place, with the wordmark's own link, and gives it back", () => {
    vi.stubGlobal("innerWidth", 1600);
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
      const b = this.id === "main-header" ? [0, 1600, 0, 100] : [300, 400, 10, 42];
      return { left: b[0], right: b[1], top: b[2], bottom: b[3], width: b[1]! - b[0]!, height: b[3]! - b[2]! } as DOMRect;
    });
    document.body.innerHTML =
      '<header id="main-header"><div class="l-header-logo"><a href="https://www.ligamagic.com.br/?view=home"><img></a></div></header>';
    const logo = document.querySelector(".l-header-logo")!;
    const link = createHeaderLink(document, FORUM)!;
    expect(link.host.dataset.placement).toBe("logo");
    expect(link.host.shadowRoot!.querySelector<HTMLAnchorElement>(".home")!.href).toBe("https://www.ligamagic.com.br/?view=home");
    expect(link.host.parentElement).toBe(logo);
    expect(getComputedStyle(logo.querySelector("img")!).visibility).toBe("hidden");
    expect(getComputedStyle(link.host).visibility).toBe("visible");
    link.destroy();
    expect(getComputedStyle(logo.querySelector("img")!).visibility).toBe("visible");
  });

  it("marks the link on the deck list itself", () => {
    document.body.innerHTML = '<header id="main-header"></header>';
    const link = createHeaderLink(document, new URL(MY_DECKS_URL))!;
    expect(link.host.shadowRoot!.querySelector(".decks")!.getAttribute("aria-current")).toBe("page");
  });

  it("goes to the login page when LigaMagic's header shows no session", () => {
    const header = readFileSync(path.join(__dirname, "../../test/fixtures/ligamagic-header-logged-out.html"), "utf8");
    document.body.innerHTML = `<header id="main-header">${header}</header>`;
    const link = createHeaderLink(document, FORUM)!;
    expect(link.host.shadowRoot!.querySelector<HTMLAnchorElement>(".decks")!.href).toBe("https://www.ligamagic.com.br/?view=logar");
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
  const size = { width: 118, height: 32 };
  const box = (left: number, right: number, top = 12, bottom = 44) => ({ left, right, top, bottom });
  const header = (width: number) => box(0, width, 0, 100);

  it("takes the wordmark's place, before the search box", () => {
    expect(placeLink(header(1568), box(317, 389, 9, 39), [box(470, 930)], size)).toEqual({ kind: "logo", left: 317, top: 8 });
  });

  it("starts a little before it where the links wouldn't fit", () => {
    expect(placeLink(header(412), box(150, 240), [box(8, 40), box(260, 404)], size)).toMatchObject({ left: 136 });
  });

  it("ignores controls on another line of the header", () => {
    expect(placeLink(header(412), box(50, 150), [box(0, 412, 60, 90)], size)).toMatchObject({ left: 50 });
  });

  it("takes a row of its own with no room, or no wordmark", () => {
    expect(placeLink(header(320), box(50, 150), [box(8, 40), box(160, 310)], size)).toEqual({ kind: "row" });
    expect(placeLink(header(320), undefined, [], size)).toEqual({ kind: "row" });
  });
});
