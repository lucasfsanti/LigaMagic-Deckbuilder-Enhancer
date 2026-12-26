import { useState } from "react";
import { formatById, unknownFormat, type FormatRules } from "../lib/format/formats";
import type { DeckFormatInfo } from "../lib/ligamagic/deck-header";
import { hasDetailChanges, readPendingSave, type SaveDetails, type SaveStorage } from "../lib/ligamagic/save-handoff";

/** A deck page that shows no format: nothing is checked. */
const NO_FORMAT = unknownFormat("");

export interface DeckDetailsOptions {
  /** The name and format the deck is saved with on LigaMagic. */
  savedName?: string;
  savedFormat?: DeckFormatInfo;
  deckId?: string;
  /** Where a save LigaMagic refused left the changes, to bring them back (save-handoff.ts). */
  saveStorage?: SaveStorage;
}

export interface DeckDetails {
  name?: string;
  /** The format's name, as LigaMagic shows it. */
  formatLabel?: string;
  format: FormatRules;
  /** What differs from LigaMagic's deck, to save; undefined when nothing does. */
  changes?: SaveDetails;
  setName(name: string): void;
  /** Takes a LigaMagic format id; any other value goes back to the saved format. Returns the format's rules. */
  setFormat(formatId: string): FormatRules;
}

/**
 * The deck's name and format as the user is editing them: LigaMagic's own
 * until changed here, and sent with the next save ("Salvar").
 */
export function useDeckDetails({ savedName, savedFormat, deckId, saveStorage }: DeckDetailsOptions): DeckDetails {
  const [changes, setChanges] = useState<SaveDetails>(() => {
    const entry = deckId && saveStorage ? readPendingSave(saveStorage, deckId) : undefined;
    return (entry?.status === "restore" && entry.details) || {};
  });
  const changedFormat = changes.formatId === undefined ? undefined : formatById(changes.formatId);
  const savedRules = savedFormat?.rules ?? NO_FORMAT;

  return {
    name: changes.name ?? savedName,
    formatLabel: changedFormat?.label ?? savedFormat?.label,
    format: changedFormat ?? savedRules,
    changes: hasDetailChanges(changes) ? changes : undefined,
    setName(name) {
      setChanges(({ name: _previous, ...rest }) => (name === savedName ? rest : { ...rest, name }));
    },
    setFormat(formatId) {
      const picked = formatId === savedRules.ligamagicId ? undefined : formatById(formatId);
      setChanges(({ formatId: _previous, ...rest }) => (picked ? { ...rest, formatId } : rest));
      return picked ?? savedRules;
    },
  };
}
