import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { createHeaderLink, HEADER_LINK_HOST_ID, isMyDecksPage, MY_DECKS_URL, placeLink } from "./header-link";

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

  it("puts the L in the logo's place where it's tight, with the logo's own link, and gives it back", () => {
    vi.stubGlobal("innerWidth", 1600);
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
      const b = this.id === "main-header" ? [0, 1600, 0, 100] : this.tagName === "INPUT" ? [405, 700, 10, 42] : [300, 400, 10, 42];
      return { left: b[0], right: b[1], top: b[2], bottom: b[3], width: b[1]! - b[0]!, height: b[3]! - b[2]! } as DOMRect;
    });
    document.body.innerHTML =
      '<header id="main-header"><div class="l-header-logo"><a href="https://www.ligamagic.com.br/?view=home"><img></a></div><input></header>';
    const logo = document.querySelector(".l-header-logo")!;
    const link = createHeaderLink(document, FORUM)!;
    expect(link.host.dataset.placement).toBe("symbol");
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
  const widths = { full: 184, symbol: 144, compact: 70 };
  const box = (left: number, right: number, top = 12, bottom = 44) => ({ left, right, top, bottom });
  const header = (width: number) => box(0, width, 0, 100);
  const place = (width: number, logo: ReturnType<typeof box> | undefined, controls: ReturnType<typeof box>[]) =>
    placeLink(header(width), logo, controls, widths, 32);

  it("keeps the whole logo with room for the link, in its place", () => {
    expect(place(1568, box(317, 389, 9, 39), [box(510, 930)])).toEqual({ kind: "full", left: 317, top: 8 });
  });

  it("moves the logo a little left when the search box is close", () => {
    expect(place(1568, box(317, 389, 9, 39), [box(470, 930)])).toMatchObject({ kind: "full", left: 279 });
  });

  it("changes the logo for the L first, then the link for its icon", () => {
    expect(place(412, box(50, 122), [box(8, 40), box(210, 404)])).toMatchObject({ kind: "symbol", left: 50 });
    expect(place(412, box(50, 122), [box(8, 40), box(150, 404)])).toMatchObject({ kind: "compact", left: 50 });
  });

  it("ignores controls on another line of the header", () => {
    expect(place(412, box(50, 122), [box(0, 412, 60, 90)])).toMatchObject({ kind: "full", left: 50 });
  });

  it("takes a row of its own with no room, or no logo", () => {
    expect(place(320, box(50, 122), [box(8, 40), box(110, 310)])).toEqual({ kind: "row" });
    expect(place(320, undefined, [])).toEqual({ kind: "row" });
  });
});
