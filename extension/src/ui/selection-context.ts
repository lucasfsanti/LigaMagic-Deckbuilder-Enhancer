import { createContext, useContext } from "react";

/** Selection mode ("Selecionar", in a card's menu): the cards picked so far, by id. */
export interface CardSelection {
  selectedIds: ReadonlySet<string>;
  toggle: (cardId: string) => void;
}

/**
 * Card rows and tiles read it: undefined while selection mode is off;
 * while it is on, each card is a thing to pick, with a checkbox, and doesn't
 * drag, open its sheet or edit its quantity and price.
 */
export const CardSelectionContext = createContext<CardSelection | undefined>(undefined);

/** This card's part in the selection, or undefined outside selection mode. */
export function useCardSelected(cardId: string): { selected: boolean; toggle: () => void } | undefined {
  const selection = useContext(CardSelectionContext);
  return selection && { selected: selection.selectedIds.has(cardId), toggle: () => selection.toggle(cardId) };
}
