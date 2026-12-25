import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type RefObject } from "react";
import type { DeckCard, Zone } from "../lib/deck/types";
import type { NameLanguage } from "../lib/deck/display-name";
import { formatCardList } from "../lib/export/generate-decklist";
import { matchesDeckFilter, type DeckFilter } from "../lib/organizer/deck-filter";
import { cardsInDeckOrder, type GroupingAxis, type SortAxis } from "../lib/organizer/group-sort";
import type { CardSelection } from "../ui/selection-context";
import { shownZone } from "./use-zone-collapse";

export interface CardSelectionOptions {
  /** The element holding the deck's cards. */
  rootRef: RefObject<HTMLElement | null>;
  cards: DeckCard[];
  filter: DeckFilter;
  collapsedZones: ReadonlySet<Zone>;
  groupingAxis: GroupingAxis;
  sortAxis: SortAxis;
  sortNameLanguage: NameLanguage;
}

const NONE: ReadonlySet<string> = new Set();

/**
 * Selection mode: picking cards of any zone to copy as a list. "Selecionar",
 * in a card's menu, or holding a card on a touch screen, turns it on with
 * that card selected. The selection is kept by card id, so filtering, regrouping,
 * sorting, moving a card or changing the view leaves it as it is; a card
 * removed from the deck leaves it. Leaving the mode empties it.
 */
export function useCardSelection({ rootRef, cards, filter, collapsedZones, groupingAxis, sortAxis, sortNameLanguage }: CardSelectionOptions) {
  const [active, setActive] = useState(false);
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(NONE);
  // The card whose menu turned the mode on: focus goes to its checkbox (the
  // menu that had it is gone), and back to the card on the way out.
  const startCardId = useRef<string | undefined>(undefined);

  const toggle = useCallback((cardId: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (!next.delete(cardId)) next.add(cardId);
      return next;
    });
  }, []);
  const clear = useCallback(() => setSelectedIds(NONE), []);
  /** "Selecionar" or "Desmarcar" in a card's menu, or a card held on a touch screen. */
  const pick = (cardId: string) => {
    if (!active) startCardId.current = cardId;
    setActive(true);
    toggle(cardId);
  };
  const exit = useCallback(() => {
    setActive(false);
    setSelectedIds(NONE);
  }, []);
  useEffect(() => {
    if (startCardId.current === undefined) return;
    const element = [...(rootRef.current?.querySelectorAll<HTMLElement>(".lmde-tab__deck-list [data-card-id]") ?? [])].find(
      (el) => el.dataset.cardId === startCardId.current,
    );
    const target = active ? element?.querySelector<HTMLElement>("input[type=checkbox]") : element;
    target?.focus({ preventScroll: true });
    if (!active) startCardId.current = undefined;
  }, [active, rootRef]);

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
    pick,
    toggle,
    isSelected: (cardId: string) => selectedIds.has(cardId),
    /** On the deckbuilder's root while the mode is on. */
    onKeyDown: active ? onKeyDown : undefined,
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
