import { describe, expect, it } from "vitest";
import { formatCardList, formatLine } from "./generate-decklist";
import type { DeckCard } from "../deck/types";

describe("formatLine (used by the save hand-off to LigaMagic's editor)", () => {
  it("writes `<quantity> <English name>`", () => {
    const card = { id: "a", name: "Sol Ring", pageNamePt: "Anel Solar", quantity: 2, zone: "mainDeck" } as DeckCard;
    expect(formatLine(card)).toBe("2 Sol Ring");
  });
});

describe("formatCardList", () => {
  it("lists one card per line, in the order given, with nothing else", () => {
    const list = formatCardList([
      { name: "Sol Ring", quantity: 1 },
      { name: "Swords to Plowshares", quantity: 1 },
      { name: "Plains", quantity: 12 },
    ]);
    expect(list).toBe("1 Sol Ring\n1 Swords to Plowshares\n12 Plains");
  });

  it("adds up a card given twice (two zones) in one line, at its first place", () => {
    expect(
      formatCardList([
        { name: "Lightning Bolt", quantity: 4 },
        { name: "Ponder", quantity: 1 },
        { name: "lightning bolt", quantity: 2 },
      ]),
    ).toBe("6 Lightning Bolt\n1 Ponder");
  });

  it("is empty with no cards", () => {
    expect(formatCardList([])).toBe("");
  });
});
