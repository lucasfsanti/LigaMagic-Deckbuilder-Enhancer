import type { ReactNode } from "react";
import type { DeckCard } from "../../lib/deck/types";
import type { FormatRules } from "../../lib/format/formats";
import { displayName, type NameLanguage } from "../../lib/deck/display-name";
import { commander500DuelBanlistAsOf } from "../../lib/banlist/commander-500-duel";
import { PROBLEM_CATEGORIES, type DeckCheck, type DeckProblem, type ProblemCategory } from "../../lib/validation/check-deck";
import type { LegalityResult } from "../../lib/legality/check-legality";
import { usePopover } from "./use-popover";
import { BottomSheet } from "./BottomSheet";
import { describeTotal, type DeckTotalsProps } from "./DeckTotals";
import { PHONE_LAYOUT_QUERY, useCompactLayout } from "../use-compact-layout";

export interface DeckValidationButtonProps {
  check: DeckCheck;
  /** The cards' legality, for its status: whether every card has been checked yet. */
  legality: LegalityResult;
  format: FormatRules;
  /** The deck's cards, to name the ones a problem is about. */
  cards: DeckCard[];
  nameLanguage: NameLanguage;
  /** The deck's value: on a phone, the button stands for it too, and the sheet shows it. */
  totals?: DeckTotalsProps;
  /** Shows a card in the deck (scrolls to it, highlights it). Omitted: the cards are named, not linked. */
  onShowCard?: (cardId: string) => void;
}

const CATEGORY_TITLE: Record<ProblemCategory, string> = {
  cards: "Cartas inválidas",
  quantities: "Quantidades",
  budget: "Orçamento",
  zones: "Comandante e zonas",
};

const BUDGET_LABEL = { ok: ", dentro do limite", over: ", acima do limite" } as const;

function problems(count: number): string {
  return `${count} ${count === 1 ? "problema" : "problemas"}`;
}

/**
 * The button's short label (its number, kept on a phone, and its words, left
 * out there) and the details' first line.
 */
function summarize(check: DeckCheck, format: FormatRules): { count?: string; words: string; full: string } {
  const count = check.problems.length;
  switch (check.state) {
    case "valid":
      return { words: "Válido", full: `Deck válido em ${format.label}` };
    case "invalid":
      return { count: String(count), words: count === 1 ? "problema" : "problemas", full: `${problems(count)} em ${format.label}` };
    case "unverified":
      return { words: "Não verificado", full: "Nenhum problema encontrado, mas a legalidade das cartas não foi verificada" };
  }
}

function StateIcon({ state }: { state: DeckCheck["state"] }) {
  const common = { className: "lmde-validation__icon", width: 14, height: 14, viewBox: "0 0 14 14", "aria-hidden": true, fill: "none" } as const;
  if (state === "valid") {
    return (
      <svg {...common}>
        <circle cx="7" cy="7" r="6.25" fill="currentColor" />
        <path d="M4 7.2l2 2 4-4.4" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (state === "invalid") {
    return (
      <svg {...common}>
        <path d="M7 1.2L13.2 12.3H0.8Z" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
        <path d="M7 5.2v3.3" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="7" cy="10.4" r="0.9" fill="#ffffff" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="7" cy="7" r="5.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4.5 7h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** A cifrão beside the state's icon: green within the budget, red above it. */
function BudgetIcon({ state }: { state: "ok" | "over" }) {
  return (
    <svg className={`lmde-validation__budget lmde-validation__budget--${state}`} width={16} height={16} viewBox="0 0 16 16" aria-hidden="true" fill="none">
      <circle cx="8" cy="8" r="7.5" fill="currentColor" />
      <path
        d="M10.4 5.9C10.1 5 9.2 4.6 8 4.6c-1.4 0-2.4.6-2.4 1.6 0 2.3 4.9 1.2 4.9 3.6 0 1-1.1 1.6-2.5 1.6-1.3 0-2.3-.5-2.6-1.4M8 3.2v9.6"
        stroke="#ffffff"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProblemItem({
  problem,
  card,
  nameLanguage,
  onShowCard,
}: {
  problem: DeckProblem;
  card: DeckCard | undefined;
  nameLanguage: NameLanguage;
  onShowCard?: (cardId: string) => void;
}) {
  if (!card) return <li className="lmde-validation__item">{problem.text}</li>;
  const name = displayName(card, nameLanguage);
  return (
    <li className="lmde-validation__item">
      {onShowCard ? (
        <button type="button" className="lmde-validation__card" title="Mostrar no deck" onClick={() => onShowCard(card.id)}>
          {name}
        </button>
      ) : (
        <span className="lmde-validation__card">{name}</span>
      )}
      <span className="lmde-validation__why">: {problem.text}</span>
    </li>
  );
}

/** The deck's value and how it stands against the budget, at the top of a phone's sheet. */
function ValueSection({ total }: { total: NonNullable<ReturnType<typeof describeTotal>> }) {
  return (
    <section className={`lmde-validation__value lmde-validation__value--${total.state}`} aria-label="Valor do deck">
      <p className="lmde-validation__amount">
        {total.amount}
        {total.cap && <span className="lmde-validation__cap"> de {total.cap}</span>}
      </p>
      <p className="lmde-validation__value-details">{total.details.join(" · ")}</p>
    </section>
  );
}

/** The details: the verdict, the problems by category, what wasn't checked, the format. */
function ValidationDetails({
  check,
  format,
  cards,
  nameLanguage,
  onShowCard,
  full,
}: Omit<DeckValidationButtonProps, "legality" | "totals"> & { full: string }) {
  const byId = new Map(cards.map((c) => [c.id, c]));
  const sections: ReactNode[] = PROBLEM_CATEGORIES.map((category) => {
    const listed = check.problems.filter((p) => p.category === category);
    if (listed.length === 0) return null;
    return (
      <section key={category} className="lmde-validation__section">
        <h3 className="lmde-validation__heading">
          {CATEGORY_TITLE[category]} <span className="lmde-validation__count">({listed.length})</span>
        </h3>
        <ul className="lmde-validation__list">
          {listed.map((problem, i) => (
            <ProblemItem
              key={`${problem.cardId ?? "deck"}-${i}`}
              problem={problem}
              card={problem.cardId ? byId.get(problem.cardId) : undefined}
              nameLanguage={nameLanguage}
              onShowCard={onShowCard}
            />
          ))}
        </ul>
      </section>
    );
  });
  return (
    <>
      <p className={`lmde-validation__verdict lmde-validation__verdict--${check.state}`}>{full}</p>
      {sections}
      {check.notices.length > 0 && (
        <section className="lmde-validation__section">
          <h3 className="lmde-validation__heading">Avisos</h3>
          <ul className="lmde-validation__list lmde-validation__list--notices">
            {check.notices.map((notice) => (
              <li key={notice} className="lmde-validation__item">
                {notice}
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="lmde-validation__format">Formato: {format.label}</p>
      {format.legality.kind === "duel500-banlist" && (
        <p className="lmde-validation__format">Lista de banidos do Duel atualizada em {commander500DuelBanlistAsOf}</p>
      )}
    </>
  );
}

/**
 * The deck's validation, in the deck bar beside "Salvar": a button that says
 * at a glance whether the deck is valid in its format ("Válido"), how many
 * problems it has ("3 problemas") or that its cards' legality couldn't be
 * checked ("Não verificado"). A click opens the details, grouped by kind,
 * each card a link to it in the deck: a panel under the button, or a sheet
 * from the bottom of a small screen. Esc or a click outside closes them.
 * On a phone the deck's value isn't in the bar (DeckTotals): it opens the
 * sheet, and in a budget format a cifrão on the button says whether it fits.
 */
export function DeckValidationButton({ check, legality, format, cards, nameLanguage, totals, onShowCard }: DeckValidationButtonProps) {
  const popover = usePopover(() => {
    // The panel's first card link, or its verdict, takes focus.
    const panel = popover.rootRef.current?.querySelector<HTMLElement>(".lmde-validation__panel");
    (panel?.querySelector<HTMLElement>("button") ?? panel)?.focus();
  });
  const compact = useCompactLayout();
  const phone = useCompactLayout(PHONE_LAYOUT_QUERY);
  const total = phone && totals ? describeTotal(totals) : undefined;
  const budgetState = total && total.state !== "neutral" ? total.state : undefined;
  const { count, words, full } = summarize(check, format);
  const close = () => {
    popover.setOpen(false);
  };
  const showCard = onShowCard
    ? (cardId: string) => {
        popover.setOpen(false);
        onShowCard(cardId);
      }
    : undefined;
  const details = (
    <ValidationDetails check={check} format={format} cards={cards} nameLanguage={nameLanguage} onShowCard={showCard} full={full} />
  );

  return (
    <div
      className="lmde-validation"
      data-legality={legality.status}
      ref={popover.rootRef}
      onKeyDown={popover.open && !compact ? popover.onKeyDown : undefined}
    >
      <button
        ref={popover.buttonRef}
        type="button"
        className={`lmde-validation__button lmde-validation--${check.state}`}
        aria-haspopup="dialog"
        aria-expanded={popover.open}
        aria-controls={popover.open && !compact ? popover.panelId : undefined}
        aria-label={total ? `Validação: ${full}. ${total.label}${budgetState ? BUDGET_LABEL[budgetState] : ""}` : `Validação: ${full}`}
        title={full}
        onClick={() => popover.setOpen((open) => !open)}
      >
        {budgetState && <BudgetIcon state={budgetState} />}
        <StateIcon state={check.state} />
        <span className="lmde-validation__short">
          {count && <span className="lmde-validation__number">{count}</span>}
          <span className="lmde-validation__words">{count ? ` ${words}` : words}</span>
        </span>
      </button>
      {popover.open &&
        (compact ? (
          <BottomSheet title={total ? "Valor e validação do deck" : "Validação do deck"} className="lmde-validation__sheet" onClose={close}>
            {total && <ValueSection total={total} />}
            {details}
          </BottomSheet>
        ) : (
          <div className="lmde-validation__panel" id={popover.panelId} role="dialog" aria-label="Validação do deck" tabIndex={-1}>
            {details}
          </div>
        ))}
    </div>
  );
}
