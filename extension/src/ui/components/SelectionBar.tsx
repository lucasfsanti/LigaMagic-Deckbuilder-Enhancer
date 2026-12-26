import { useEffect, useRef, useState } from "react";

export interface SelectionBarProps {
  /** How many cards are selected, copies included, as the zones count them. */
  count: number;
  /** The selected cards as text, one `<quantity> <name>` line each. */
  list: string;
  copyText: (text: string) => Promise<boolean>;
  /** Selects every card in view. Omitted: there is none left to select. */
  onSelectAll?: () => void;
  onClear: () => void;
  onExit: () => void;
}

/**
 * Selection mode's bar, at the bottom of the screen: how many cards are
 * selected, "Copiar lista", "Selecionar todas", "Limpar" and "✕" to leave.
 * After a copy it says whether it worked, until the list changes.
 * "Selecionar todas" and "Limpar" leave themselves nothing to do, so they are
 * only marked as disabled: a real `disabled` would drop the keyboard's focus.
 */
export function SelectionBar({ count, list, copyText, onSelectAll, onClear, onExit }: SelectionBarProps) {
  const [copied, setCopied] = useState<{ list: string; ok: boolean } | undefined>();
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  // A result describes the list it copied, not one changed since.
  const result = copied?.list === list ? copied : undefined;

  async function copy() {
    // Emptied first, so a second copy of the same list is announced again.
    setCopied(undefined);
    const ok = await copyText(list);
    if (mounted.current) setCopied({ list, ok });
  }

  return (
    <div className="lmde-selection" role="group" aria-label="Seleção de cartas">
      <div className="lmde-selection__text" role="status">
        <span className="lmde-selection__count">
          {count === 0 ? "Nenhuma carta selecionada" : count === 1 ? "1 carta selecionada" : `${count} cartas selecionadas`}
        </span>
        {result && (
          <span className={`lmde-selection__result lmde-selection__result--${result.ok ? "ok" : "failed"}`}>
            {result.ok ? "Lista copiada" : "Não foi possível copiar: o navegador recusou"}
          </span>
        )}
      </div>
      <div className="lmde-selection__actions">
        <button type="button" className="lmde-selection__copy" disabled={count === 0} onClick={() => void copy()}>
          Copiar lista
        </button>
        <button
          type="button"
          className="lmde-selection__button"
          aria-disabled={!onSelectAll}
          title="Seleciona as cartas à mostra: segue os filtros e deixa de fora as zonas recolhidas"
          onClick={onSelectAll}
        >
          Selecionar todas
        </button>
        <button type="button" className="lmde-selection__button" aria-disabled={count === 0} onClick={onClear}>
          Limpar
        </button>
        <button type="button" className="lmde-selection__exit" aria-label="Sair da seleção" title="Sair da seleção (Esc)" onClick={onExit}>
          ✕
        </button>
      </div>
    </div>
  );
}
