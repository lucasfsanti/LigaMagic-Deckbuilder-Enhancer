import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { detectDeckPageContent, detectLigaMagicPage } from "./page-detection";

function page(html: string): Document {
  return new DOMParser().parseFromString(html, "text/html");
}

function fixture(name: string): Document {
  return page(readFileSync(path.join(process.cwd(), "test/fixtures", name), "utf8"));
}

describe("detectLigaMagicPage (task 2.2)", () => {
  it("detects a deck page", () => {
    expect(
      detectLigaMagicPage(new URL("https://www.ligamagic.com.br/?view=dks/deck&id=10174508")),
    ).toBe("deck");
  });

  it("stays inactive on the deck list (dks/decks)", () => {
    expect(
      detectLigaMagicPage(new URL("https://www.ligamagic.com.br/?view=dks/decks&tipo=1")),
    ).toBe("none");
  });

  it("stays inactive on a collection page", () => {
    expect(
      detectLigaMagicPage(new URL("https://www.ligamagic.com.br/?view=colecao/colecao")),
    ).toBe("none");
  });

  it("stays inactive on an unrelated LigaMagic page", () => {
    expect(
      detectLigaMagicPage(new URL("https://www.ligamagic.com.br/?view=forum/mensagem&id=1")),
    ).toBe("none");
  });

  it("stays inactive on a non-LigaMagic host", () => {
    expect(detectLigaMagicPage(new URL("https://example.com/?view=dks/deck&id=1"))).toBe("none");
  });

  it("stays inactive on the bare LigaMagic homepage", () => {
    expect(detectLigaMagicPage(new URL("https://www.ligamagic.com.br/"))).toBe("none");
  });
});

describe("detectLigaMagicPage: deleting a deck", () => {
  it("stays out of the page LigaMagic answers a deck's deletion with", () => {
    expect(detectLigaMagicPage(new URL("https://www.ligamagic.com.br/?view=dks/deck&id=10362623&remove=1&key=abc123"))).toBe("none");
  });
});

describe("detectLigaMagicPage: the deck editor", () => {
  it("recognizes LigaMagic's deck editor", () => {
    expect(detectLigaMagicPage(new URL("https://www.ligamagic.com.br/?view=dks/editar&id=1"))).toBe("editor");
  });

  it("doesn't take the new-deck page for the editor", () => {
    expect(detectLigaMagicPage(new URL("https://www.ligamagic.com.br/?view=dks/novo&copy=1"))).toBe("none");
  });
});

describe("detectDeckPageContent: a deck page by its content", () => {
  it("finds a deck in a deck page", () => {
    expect(detectDeckPageContent(fixture("ligamagic-deck-full.html"))).toBe("deck");
  });

  it.each(['<div id="deck-view"></div>', '<div id="deck-header"></div>', '<input id="deck-id">', '<div id="dk-tab-1-7"></div>', '<div id="dk-val-1-7"></div>'])(
    "counts any one of the deck view's elements, even when the rest changed: %s",
    (html) => {
      expect(detectDeckPageContent(page(html))).toBe("deck");
    },
  );

  it("tells LigaMagic's notice for a deleted or private deck", () => {
    expect(detectDeckPageContent(fixture("ligamagic-deck-unavailable.html"))).toBe("deck-unavailable");
  });

  it("finds no deck in another page served at the deck view", () => {
    expect(detectDeckPageContent(page("<main><b>Visualizar deck</b><p>Deck excluído com sucesso.</p></main>"))).toBe("other");
  });
});
