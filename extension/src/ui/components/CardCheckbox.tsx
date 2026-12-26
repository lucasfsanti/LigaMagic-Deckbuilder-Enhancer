/** A card's checkbox in selection mode. A click on the rest of the card toggles it too (CardRow, CardVisualTile). */
export function CardCheckbox({ name, selected, toggle }: { name: string; selected: boolean; toggle: () => void }) {
  return <input type="checkbox" className="lmde-card-check" aria-label={`Selecionar ${name}`} checked={selected} onChange={toggle} />;
}
