export type LigaMagicPageKind = "deck" | "editor" | "none";

export function isLigaMagicHost(url: URL): boolean {
  return /(^|\.)ligamagic\.com\.br$/.test(url.hostname);
}

/**
 * Detects whether the given location is a LigaMagic deck page. Anywhere
 * else, the deck list (`?view=dks/decks`) and collection pages included,
 * there is no deckbuilder and nothing is read from the page: only the "Meus
 * Decks" link goes into LigaMagic's header (header-link.ts).
 *
 * URL shape confirmed against LigaMagic's live site: a deck page lives at
 * `?view=dks/deck&id=<n>`.
 */
export function detectLigaMagicPage(url: URL): LigaMagicPageKind {
  if (!isLigaMagicHost(url)) return "none";

  const view = url.searchParams.get("view") ?? "";
  if (view === "dks/deck") return "deck";
  // LigaMagic's deck editor: touched only to run a save the user started.
  if (view === "dks/editar") return "editor";
  return "none";
}
