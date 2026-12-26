import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { FORMAT_RULES, type FormatRules } from "../../lib/format/formats";

/** The longest deck name LigaMagic's editor takes (`deck_nome`). */
export const DECK_NAME_MAX_LENGTH = 70;

/** LigaMagic's formats, in its editor's order. */
const FORMAT_CHOICES = [...FORMAT_RULES].sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));

export interface DeckTitleProps {
  /** The deck's name; not offered for editing when LigaMagic's page shows none. */
  name?: string;
  formatLabel?: string;
  format: FormatRules;
  /** Omitted on a deck the user can't edit: name and format are then plain text. */
  onNameChange?: (name: string) => void;
  /** Called with a LigaMagic format id, or "" to go back to a saved format that has none. */
  onFormatChange?: (formatId: string) => void;
  /** The label of a saved format this extension doesn't know (or ""), kept as a choice. */
  unlistedFormat?: string;
  /** The deck is still loading: the fields are in place, but can't be used yet. */
  disabled?: boolean;
}

/** The deck bar's name and format; on the user's own deck, both can be changed in place. */
export function DeckTitle({ name, formatLabel, format, onNameChange, onFormatChange, unlistedFormat, disabled = false }: DeckTitleProps) {
  return (
    <div className="lmde-deckbar__title">
      {name !== undefined &&
        (onNameChange ? <NameField name={name} onChange={onNameChange} disabled={disabled} /> : <span className="lmde-deckbar__name">{name}</span>)}
      {onFormatChange ? (
        // The text shows at its own width, with the select, invisible, over it.
        <span className="lmde-deckbar__format lmde-format-field">
          <span className="lmde-format-field__text" aria-hidden="true">
            {formatLabel || "Escolher formato"}
          </span>
          <svg className="lmde-format-field__chevron" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <select
            className="lmde-format-field__select"
            aria-label="Formato do deck"
            title="Mudar o formato do deck"
            disabled={disabled}
            value={format.ligamagicId ?? ""}
            onChange={(e) => onFormatChange(e.target.value)}
          >
            {unlistedFormat !== undefined && <option value="">{unlistedFormat || "Sem formato"}</option>}
            {FORMAT_CHOICES.map((rules) => (
              <option key={rules.ligamagicId} value={rules.ligamagicId}>
                {rules.label}
              </option>
            ))}
          </select>
        </span>
      ) : (
        formatLabel && <span className="lmde-deckbar__format">{formatLabel}</span>
      )}
    </div>
  );
}

/**
 * The deck's name as a button that turns into a text field: Enter (or
 * leaving the field) keeps the new name, Esc the old one. An empty name is
 * refused, as LigaMagic does.
 */
function NameField({ name, onChange, disabled }: { name: string; onChange: (name: string) => void; disabled: boolean }) {
  const [draft, setDraft] = useState<string | undefined>();
  const [empty, setEmpty] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // Enter and Esc give the focus back to the button; leaving the field doesn't.
  const refocus = useRef(false);
  const editing = draft !== undefined;
  useEffect(() => {
    if (editing) inputRef.current?.select();
    else if (refocus.current) buttonRef.current?.focus();
    refocus.current = false;
  }, [editing]);

  function close() {
    setDraft(undefined);
    setEmpty(false);
  }

  function commit(onEmpty: () => void) {
    if (draft === undefined) return;
    const next = draft.replace(/\s+/g, " ").trim();
    if (!next) {
      onEmpty();
      return;
    }
    if (next !== name) onChange(next);
    close();
  }

  function onKeyDown(event: KeyboardEvent) {
    // Enter that picks a suggestion of the keyboard's isn't ours.
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Enter") {
      event.preventDefault();
      refocus.current = true;
      commit(() => {
        refocus.current = false;
        setEmpty(true);
      });
    } else if (event.key === "Escape") {
      // Esc here is only for the field (it also leaves selection mode).
      event.stopPropagation();
      refocus.current = true;
      close();
    }
  }

  if (!editing) {
    return (
      <button
        ref={buttonRef}
        type="button"
        className="lmde-deckbar__name lmde-name-button"
        title="Mudar o nome do deck"
        aria-label={`Mudar o nome do deck: ${name}`}
        disabled={disabled}
        onClick={() => setDraft(name)}
      >
        <span className="lmde-name-button__text">{name}</span>
        <svg className="lmde-name-button__icon" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M2 12l.6-2.8L9.7 2.1a1 1 0 0 1 1.4 0l.8.8a1 1 0 0 1 0 1.4L4.8 11.4 2 12Z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      </button>
    );
  }
  return (
    <>
      <input
        ref={inputRef}
        type="text"
        className="lmde-deckbar__name lmde-name-input"
        aria-label="Nome do deck"
        aria-invalid={empty}
        aria-describedby={empty ? "lmde-name-error" : undefined}
        value={draft}
        maxLength={DECK_NAME_MAX_LENGTH}
        enterKeyHint="done"
        autoComplete="off"
        autoFocus
        onChange={(e) => {
          setDraft(e.target.value);
          setEmpty(false);
        }}
        onKeyDown={onKeyDown}
        onBlur={() => commit(close)}
      />
      {empty && (
        <span className="lmde-name-error" id="lmde-name-error" role="alert">
          O deck precisa de um nome.
        </span>
      )}
    </>
  );
}
