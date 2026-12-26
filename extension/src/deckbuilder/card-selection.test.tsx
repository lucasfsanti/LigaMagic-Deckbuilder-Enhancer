import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import type { DndContextProps, DragEndEvent, DragMoveEvent, DragStartEvent } from "@dnd-kit/core";
import type { DeckCard } from "../lib/deck/types";
import { formatById } from "../lib/format/formats";
import { COMPACT_LAYOUT_QUERY } from "../ui/use-compact-layout";
import { DeckbuilderRoot } from "./DeckbuilderRoot";

// The real DndContext's handlers, to end a drag directly (jsdom has no layout to drag over).
let dnd: Pick<DndContextProps, "onDragStart" | "onDragMove" | "onDragEnd"> = {};
vi.mock("@dnd-kit/core", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@dnd-kit/core")>();
  return {
    ...actual,
    DndContext: (props: DndContextProps) => {
      dnd = props;
      return <actual.DndContext {...props} />;
    },
  };
});

const mockUseDeck = vi.fn();
vi.mock("./use-deck", () => ({
  useDeck: () => ({
    flaggedCardIds: new Set<string>(),
    ready: true,
    pageStatus: "ok",
    nameLanguage: "pt",
    moveCard: vi.fn(),
    setQuantity: vi.fn(),
    removeCard: vi.fn(),
    ...mockUseDeck(),
  }),
}));

function card(id: string, name: string, zone: DeckCard["zone"], extra: Partial<DeckCard> & { typeLine?: string; cmc?: number } = {}): DeckCard {
  const { typeLine = "Artifact", cmc = 1, ...rest } = extra;
  return {
    id,
    name,
    quantity: 1,
    zone,
    pageLowestPrice: 4,
    pageImageUrl: `https://example.com/${id}.jpg`,
    pageManaCostSymbols: undefined,
    pageNamePt: undefined,
    enrichment: { name, typeLine, colorIdentity: [], cmc, layout: "normal", legalInCommander: true, scryfallId: id, imageUrl: undefined, faceManaCosts: undefined },
    enrichmentStatus: "ok",
    ...rest,
  };
}

// Out of display order on purpose: the list follows the deck, not this.
const DECK = [
  card("maybe", "Ponder", "maybeboard", { typeLine: "Sorcery" }),
  card("land", "Plains", "mainDeck", { typeLine: "Basic Land — Plains", quantity: 12, pageNamePt: "Planície" }),
  card("side", "Sol Ring", "sideboard", { pageNamePt: "Anel Solar", quantity: 2 }),
  card("ring", "Sol Ring", "mainDeck", { pageNamePt: "Anel Solar" }),
  card("swords", "Swords to Plowshares", "mainDeck", { typeLine: "Instant", pageNamePt: "Espadas em Arados" }),
  card("cmd", "Xyris, the Writhing Storm", "comandante", { typeLine: "Legendary Creature" }),
];

const props = {
  captures: { subscribe: () => () => {}, latest: () => undefined },
  pageUrl: "https://www.ligamagic.com.br/?view=dks/deck&id=1",
  onShowOriginal: vi.fn(),
  deckFormat: { label: "Commander 500", rules: formatById("35")! },
};

const writeText = vi.fn<(text: string) => Promise<void>>();

function open(cards = DECK) {
  mockUseDeck.mockReturnValue({ cards });
  const view = render(<DeckbuilderRoot {...props} />);
  return {
    ...view,
    update(next: DeckCard[]) {
      mockUseDeck.mockReturnValue({ cards: next });
      view.rerender(<DeckbuilderRoot {...props} />);
    },
  };
}
/** "Selecionar" (or "Desmarcar") in the card's right-click menu. */
function pickFromMenu(id: string, action = "Selecionar") {
  fireEvent.contextMenu(cardElement(id), { clientX: 5, clientY: 5 });
  fireEvent.click(screen.getByRole("menuitem", { name: action }));
}
/** Selection mode on, with nothing selected. */
function start() {
  pickFromMenu("swords");
  press("Limpar");
}
const bar = () => within(screen.getByRole("group", { name: "Seleção de cartas" }));
const press = (name: string) => fireEvent.click(bar().getByRole("button", { name }));
const status = () => bar().getByRole("status").textContent;
const box = (name: string) => screen.getByRole("checkbox", { name: `Selecionar ${name}` }) as HTMLInputElement;
// In the deck list: the side column's preview carries its card's id too.
const cardElement = (id: string) => document.querySelector<HTMLElement>(`.lmde-tab__deck-list [data-card-id="${id}"]`)!;
const expand = (zone: string) => fireEvent.click(screen.getByRole("button", { name: `expandir ${zone}` }));
async function copy() {
  await act(async () => press("Copiar lista"));
  return writeText.mock.lastCall?.[0];
}

beforeEach(() => {
  writeText.mockReset().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
});
afterEach(() => {
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
  vi.unstubAllGlobals();
});

describe("selecting cards and copying them as a list (issue #57)", () => {
  it("copies the selected cards only, from any zone, in deck order, in English, one line per name", async () => {
    // A deck of someone else's: canEdit is left out (false).
    open();
    start();
    expand("Sideboard");
    fireEvent.click(cardElement("side"));
    fireEvent.click(cardElement("land"));
    fireEvent.click(cardElement("ring"));
    fireEvent.click(cardElement("cmd"));

    expect(status()).toBe("16 cartas selecionadas");
    expect(await copy()).toBe("1 Xyris, the Writhing Storm\n3 Sol Ring\n12 Plains");
    expect(status()).toContain("Lista copiada");
  });

  it("picks and unpicks through the checkbox too, once per click", () => {
    open();
    start();
    fireEvent.click(box("Espadas em Arados"));
    expect(box("Espadas em Arados").checked).toBe(true);
    expect(status()).toBe("1 carta selecionada");
    fireEvent.click(box("Espadas em Arados"));
    expect(box("Espadas em Arados").checked).toBe(false);
    expect(status()).toBe("Nenhuma carta selecionada");
  });

  it.each(["Texto", "Pilhas", "Grade", "Grade Compacta"])("works in the %s view and keeps the selection when it changes", (view) => {
    open();
    start();
    fireEvent.click(cardElement("ring"));
    fireEvent.click(screen.getAllByRole("radio", { name: view })[0]!);
    expect(box("Anel Solar").checked).toBe(true);
    fireEvent.click(cardElement("swords"));
    expect(box("Espadas em Arados").checked).toBe(true);
    // Not brought to the front of its stack, as outside the mode.
    expect(document.querySelector(".lmde-tile--pinned")).toBeNull();
  });

  it("follows unsaved edits: quantities, a move and a removal", async () => {
    const { update } = open();
    start();
    for (const id of ["ring", "swords", "land"]) fireEvent.click(cardElement(id));
    update(
      DECK.filter((c) => c.id !== "swords").map((c) => (c.id === "land" ? { ...c, quantity: 9 } : c.id === "ring" ? { ...c, zone: "maybeboard" as const } : c)),
    );
    expect(await copy()).toBe("9 Plains\n1 Sol Ring");
  });

  it("'Selecionar todas' takes the cards in view, adding to the selection; 'Limpar' empties it", async () => {
    open();
    start();
    fireEvent.click(cardElement("swords"));
    fireEvent.click(screen.getByRole("button", { name: /^Filtros/ }));
    fireEvent.change(screen.getByRole("searchbox", { name: /nome/i }), { target: { value: "sol ring" } });
    press("Selecionar todas");
    // Sideboard is collapsed: its Sol Ring isn't taken.
    expect(await copy()).toBe("1 Swords to Plowshares\n1 Sol Ring");
    expect(bar().getByRole("button", { name: "Selecionar todas" }).getAttribute("aria-disabled")).toBe("true");

    press("Limpar");
    expect(status()).toBe("Nenhuma carta selecionada");
    expect((bar().getByRole("button", { name: "Copiar lista" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("says when the browser refuses to copy, until the selection changes", async () => {
    writeText.mockRejectedValue(new Error("denied"));
    open();
    start();
    fireEvent.click(cardElement("ring"));
    await copy();
    expect(status()).toContain("Não foi possível copiar");
    fireEvent.click(cardElement("swords"));
    expect(status()).toBe("2 cartas selecionadas");
  });

  it("'Selecionar' in a card's menu turns the mode on with that card; in the mode, the menu selects or unselects", () => {
    open();
    expect(screen.queryByRole("button", { name: /Selecionar/ })).toBeNull();
    fireEvent.click(within(cardElement("ring")).getByRole("button", { name: "Ações para Anel Solar" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Selecionar" }));
    expect(status()).toBe("1 carta selecionada");
    expect(box("Anel Solar").checked).toBe(true);
    // The menu that had the focus is gone.
    expect(document.activeElement).toBe(box("Anel Solar"));

    pickFromMenu("swords");
    expect(status()).toBe("2 cartas selecionadas");
    pickFromMenu("ring", "Desmarcar");
    expect(box("Anel Solar").checked).toBe(false);
    expect(status()).toBe("1 carta selecionada");
  });

  it("leaves by '✕' or Esc, emptying the selection and giving focus back to the card", () => {
    open();
    for (const leave of [
      () => press("Sair da seleção"),
      () => fireEvent.keyDown(document.body, { key: "Escape" }),
      () => fireEvent.keyDown(box("Anel Solar"), { key: "Escape" }),
    ]) {
      pickFromMenu("ring");
      expect(status()).toBe("1 carta selecionada");
      leave();
      expect(screen.queryByRole("group", { name: "Seleção de cartas" })).toBeNull();
      expect(screen.queryAllByRole("checkbox")).toHaveLength(0);
      expect(document.activeElement).toBe(cardElement("ring"));
    }
  });

  it("Esc that closes a panel or a card's menu doesn't leave the mode", () => {
    open();
    start();
    fireEvent.click(screen.getByRole("button", { name: /^Filtros/ }));
    fireEvent.keyDown(screen.getByRole("searchbox", { name: /nome/i }), { key: "Escape" });
    fireEvent.contextMenu(cardElement("ring"), { clientX: 5, clientY: 5 });
    fireEvent.keyDown(screen.getByRole("menu", { name: "Ações para Anel Solar" }), { key: "Escape" });
    expect(screen.queryByRole("menu", { name: "Ações para Anel Solar" })).toBeNull();
    expect(screen.getByRole("group", { name: "Seleção de cartas" })).toBeTruthy();
  });

  it("on a small screen, 'Selecionar' is in the card's sheet, and in the mode a tap picks the card", () => {
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: query === COMPACT_LAYOUT_QUERY, addEventListener: () => {}, removeEventListener: () => {} }));
    open();
    fireEvent.click(cardElement("ring"));
    fireEvent.click(within(document.querySelector("dialog")!).getByText("Selecionar"));
    expect(document.querySelector("dialog")).toBeNull();
    expect(box("Anel Solar").checked).toBe(true);
    fireEvent.click(cardElement("swords"));
    expect(document.querySelector("dialog")).toBeNull();
    expect(status()).toBe("2 cartas selecionadas");
    // Holding a card (the browser's long press) picks it too.
    fireEvent.contextMenu(cardElement("land"), { clientX: 5, clientY: 5 });
    expect(document.querySelector("dialog")).toBeNull();
    expect(status()).toBe("14 cartas selecionadas");
    press("Sair da seleção");
    fireEvent.click(cardElement("swords"));
    expect(document.querySelector("dialog")).toBeTruthy();
  });

  describe("holding a card on a touch screen", () => {
    /** Lifts `id`, moves it through `path` (px from where it was) and lets go over `over`. */
    function lift(id: string, activator: string, path: { x: number; y: number }[], over = id) {
      const active = { id, data: { current: { card: DECK.find((c) => c.id === id) } }, rect: { current: {} } };
      act(() => {
        dnd.onDragStart?.({ active } as unknown as DragStartEvent);
        for (const delta of path) dnd.onDragMove?.({ active, delta } as unknown as DragMoveEvent);
        dnd.onDragEnd?.({ active, over: { id: over }, delta: path.at(-1), activatorEvent: new Event(activator) } as unknown as DragEndEvent);
      });
    }
    const selecting = () => screen.queryByRole("group", { name: "Seleção de cartas" }) !== null;

    it("let go in place, selects it, even over a neighbour's edge; it never moves the card", () => {
      const moveCard = vi.fn();
      const reorderWithinGroup = vi.fn();
      mockUseDeck.mockReturnValue({ cards: DECK, moveCard, reorderWithinGroup });
      render(<DeckbuilderRoot {...props} />);
      lift("ring", "touchstart", [{ x: 3, y: -6 }], "sideboard");
      expect(status()).toBe("1 carta selecionada");
      expect(box("Anel Solar").checked).toBe(true);
      expect(moveCard).not.toHaveBeenCalled();
      expect(reorderWithinGroup).not.toHaveBeenCalled();
    });

    it("moved, drags it as before, without selecting; also when it comes back to where it was", () => {
      const moveCard = vi.fn();
      mockUseDeck.mockReturnValue({ cards: DECK, moveCard });
      render(<DeckbuilderRoot {...props} />);
      lift("ring", "touchstart", [{ x: 0, y: 200 }], "sideboard");
      expect(moveCard).toHaveBeenCalledWith("ring", "sideboard");
      lift("ring", "touchstart", [{ x: 0, y: 80 }, { x: 0, y: 1 }]);
      expect(selecting()).toBe(false);
    });

    it("with the mouse or the keyboard, never selects", () => {
      open();
      for (const activator of ["pointerdown", "keydown"]) lift("ring", activator, [{ x: 0, y: 5 }]);
      expect(selecting()).toBe(false);
    });
  });

  it("only while selecting, quantity and price are plain text and the card isn't a drag handle", () => {
    open();
    const editable = () => cardElement("ring").querySelectorAll("input:not([type=checkbox]), button").length;
    expect(editable()).toBe(2);
    expect(cardElement("ring").getAttribute("aria-roledescription")).toBe("sortable");
    start();
    expect(editable()).toBe(0);
    expect(cardElement("ring").getAttribute("aria-roledescription")).toBeNull();
    fireEvent.click(within(cardElement("ring")).getByText("R$4,00"));
    expect(editable()).toBe(0);
  });
});
