import type { DeckCard } from "../deck/types";

/** One `<quantity> <name>` line, as LigaMagic's importer and editor expect. */
export function formatLine(card: Pick<DeckCard, "quantity" | "name">): string {
  return `${card.quantity} ${card.name}`;
}

/**
 * A plain card list, one `<quantity> <English name>` line per card, in the
 * order given. A card given more than once (the same name in two zones) is
 * one line, at its first place, with the quantities added up.
 */
export function formatCardList(cards: readonly Pick<DeckCard, "quantity" | "name">[]): string {
  const lines = new Map<string, { name: string; quantity: number }>();
  for (const { name, quantity } of cards) {
    const key = name.trim().toLowerCase();
    const line = lines.get(key);
    if (line) line.quantity += quantity;
    else lines.set(key, { name: name.trim(), quantity });
  }
  return [...lines.values()].map(formatLine).join("\n");
}
