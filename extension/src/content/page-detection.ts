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
/**
 * What a `?view=dks/deck` page holds, by its content. LigaMagic serves other
 * pages at that view too (the answer after a deck is deleted, say), and only
 * a page that holds a deck, or LigaMagic's "Ops! Este Deck não existe" notice,
 * gets the deckbuilder: anywhere else it would wrongly say the layout changed.
 *
 * - "deck": any of the deck view's own elements (live page, 2026-12-31:
 *   `#deck-header`, `#deck-view`, `#deck-id`, the `dk-tab-*` tabs and their
 *   `dk-val-*` lists). Several are checked, so a page that keeps some of them
 *   but no longer parses still counts, and reports the layout change.
 * - "deck-unavailable": the `.alertaErro` notice for a deleted or private deck.
 * - "other": neither.
 */
export type DeckPageContent = "deck" | "deck-unavailable" | "other";

export const DECK_PAGE_MARKERS = '#deck-view, #deck-header, #deck-id, [id^="dk-tab-"], [id^="dk-val-"]';

export function detectDeckPageContent(root: ParentNode): DeckPageContent {
  if (root.querySelector(DECK_PAGE_MARKERS)) return "deck";
  if (root.querySelector(".alertaErro")) return "deck-unavailable";
  return "other";
}

export function detectLigaMagicPage(url: URL): LigaMagicPageKind {
  if (!isLigaMagicHost(url)) return "none";

  const view = url.searchParams.get("view") ?? "";
  // `&remove=1` is LigaMagic's deck deletion (live, 2026-12-31:
  // `?view=dks/deck&id=<n>&remove=1&key=<k>`): no deck view to take over.
  if (view === "dks/deck") return url.searchParams.has("remove") ? "none" : "deck";
  // LigaMagic's deck editor: touched only to run a save the user started.
  if (view === "dks/editar") return "editor";
  return "none";
}
