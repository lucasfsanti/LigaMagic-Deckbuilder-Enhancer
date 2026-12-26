import { useId } from "react";
import type { DeckValidation } from "../../lib/format/deck-validation";
import { PHONE_LAYOUT_QUERY, useCompactLayout } from "../use-compact-layout";

export type DeckTotalsProps = Pick<DeckValidation, "budget" | "value">;

function formatBrl(amount: number): string {
  return `R$${amount.toFixed(2).replace(".", ",")}`;
}

function percent(total: number, cap: number): string {
  return `${Math.round((total / cap) * 100)}%`;
}

function missingPriceNote(count: number): string | undefined {
  if (count === 0) return undefined;
  return `${count} ${count === 1 ? "carta sem preço" : "cartas sem preço"}`;
}

interface Total {
  amount: string;
  /** The format's cap, in a budget format. */
  cap?: string;
  /** ok: within the format's cap; over: above it; neutral: the format has no cap. */
  state: "ok" | "over" | "neutral";
  /** The share of the cap and what is left or over, or that there is no cap; cards with no price. */
  details: string[];
  /** The figure in words. */
  label: string;
}

/** The deck's value as shown in the deck bar and, on a phone, in the validation's sheet. */
export function describeTotal({ budget, value }: DeckTotalsProps): Total | undefined {
  const lines = (...details: (string | undefined)[]) => details.filter((d): d is string => Boolean(d));
  if (budget) {
    const amount = formatBrl(budget.total);
    const cap = formatBrl(budget.cap);
    return {
      amount,
      cap,
      state: budget.isOverCap ? "over" : "ok",
      label: `Valor total: ${amount} de ${cap}`,
      details: lines(
        `${percent(budget.total, budget.cap)} do limite de ${cap}`,
        budget.isOverCap ? `${formatBrl(budget.overAmount)} acima do limite` : `${formatBrl(budget.cap - budget.total)} restantes`,
        missingPriceNote(budget.cardsMissingPrice.length),
      ),
    };
  }
  if (value) {
    const amount = formatBrl(value.total);
    return {
      amount,
      state: "neutral",
      label: `Valor total: ${amount}`,
      details: lines("Este formato não tem limite de valor", missingPriceNote(value.cardsMissingPrice.length)),
    };
  }
  return undefined;
}

/**
 * The deck's value, in the deck bar beside "Salvar". In a budget format it
 * is colored by whether it fits the budget (green within, red above), and
 * its share of the budget and what is left or over show on hover or focus;
 * any other format shows a plain total. A phone's bar has no room for it:
 * there DeckValidationButton's sheet shows it.
 */
export function DeckTotals(props: DeckTotalsProps) {
  const tipId = useId();
  const phone = useCompactLayout(PHONE_LAYOUT_QUERY);
  const total = describeTotal(props);
  if (!total || phone) return null;
  const lines = total.state === "neutral" ? ["Valor total do deck", ...total.details] : total.details;
  return (
    <div className="lmde-totals">
      <div
        className={`lmde-total lmde-total--${total.state} lmde-total--value`}
        // Focusable, so the details also open from the keyboard and with a tap.
        tabIndex={0}
        aria-label={total.label}
        aria-describedby={tipId}
      >
        <span className="lmde-total__amount">{total.amount}</span>
        <span className="lmde-total__tip" role="tooltip" id={tipId}>
          {lines.map((line) => (
            <span key={line} className="lmde-total__tip-line">
              {line}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
