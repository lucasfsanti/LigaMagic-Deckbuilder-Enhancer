import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import type { DeckCard, Zone } from "../lib/deck/types";
import type { NameLanguage } from "../lib/deck/display-name";
import { formatCardList } from "../lib/export/generate-decklist";
import { matchesDeckFilter, type DeckFilter } from "../lib/organizer/deck-filter";
import { cardsInDeckOrder, type GroupingAxis, type SortAxis } from "../lib/organizer/group-sort";
import type { CardSelection } from "../ui/selection-context";
import { shownZone } from "./use-zone-collapse";

export interface CardSelectionOptions {
  cards: DeckCard[];
  filter: DeckFilter;
  collapsedZones: ReadonlySet<Zone>;
  groupingAxis: GroupingAxis;
  sortAxis: SortAxis;
  sortNameLanguage: NameLanguage;
}

const NONE: ReadonlySet<string> = new Set();

/**
 * Selection mode ("Selecionar cartas"): picking cards of any zone to copy as
 * a list. The selection is kept by card id, so filtering, regrouping,
 * sorting, moving a card or changing the view leaves it as it is; a card
 * removed from the deck leaves it. Leaving the mode empties it.
 */
export function useCardSelection({ cards, filter, collapsedZones, groupingAxis, sortAxis, sortNameLanguage }: CardSelectionOptions) {
  const [active, setActive] = useState(false);
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(NONE);
  // The button that turned the mode on: focus goes back to it on the way out.
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggle = useCallback((cardId: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (!next.delete(cardId)) next.add(cardId);
      return next;
    });
  }, []);
  const clear = useCallback(() => setSelectedIds(NONE), []);
  const start = useCallback(() => setActive(true), []);
  const exit = useCallback(() => {
    setActive(false);
    setSelectedIds(NONE);
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  // Esc leaves the mode, unless a menu or panel has used it to close itself
  // (it then calls preventDefault). Keys typed in the deckbuilder never reach
  // the document (deckbuilder-host.ts), so its root listens too (onKeyDown).
  const onKeyDown = useCallback(
    (event: KeyboardEvent | ReactKeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) exit();
    },
    [exit],
  );
  useEffect(() => {
    if (!active) return;
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [active, onKeyDown]);

  /** For CardSelectionContext: undefined while the mode is off. */
  const context = useMemo<CardSelection | undefined>(() => (active ? { selectedIds, toggle } : undefined), [active, selectedIds, toggle]);

  const selected = active
    ? cardsInDeckOrder(cards, groupingAxis, sortAxis, sortNameLanguage).filter((c) => selectedIds.has(c.id))
    : [];
  const unselectedInView = active
    ? cards.filter((c) => !selectedIds.has(c.id) && !collapsedZones.has(shownZone(c.zone)) && matchesDeckFilter(c, filter))
    : [];

  return {
    active,
    context,
    buttonRef,
    /** On the deckbuilder's root while the mode is on. */
    onKeyDown: active ? onKeyDown : undefined,
    setActive: (next: boolean) => (next ? start() : exit()),
    /** SelectionBar's props. */
    bar: {
      count: selected.reduce((sum, c) => sum + c.quantity, 0),
      list: formatCardList(selected),
      onSelectAll:
        unselectedInView.length > 0
          ? () => setSelectedIds((prev) => new Set([...prev, ...unselectedInView.map((c) => c.id)]))
          : undefined,
      onClear: clear,
      onExit: exit,
    },
  };
}
