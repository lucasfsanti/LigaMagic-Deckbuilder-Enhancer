import { detectLigaMagicPage, isLigaMagicHost } from "./page-detection";
import { createHeaderLink, type HeaderLink } from "./header-link";
import { watchPage } from "../lib/capture/watch-deck-page";
import { parseDeckPage } from "../lib/capture/deck-page-parser";
import { createCaptureEmitter, type CaptureSource } from "../lib/capture/capture-emitter";
import { ChromeLocalStore, type KeyValueStore } from "../lib/scryfall/cache";
import { createDeckbuilderHost, type DeckbuilderHost } from "./deckbuilder-host";
import { createOpenButton, type OpenButton } from "./open-button";
import { getDeckbuilderView, setDeckbuilderView } from "./view-preference";
import type { DeckbuilderUiModule, MountedDeckbuilder } from "./deckbuilder-contract";
import { runEditorSave } from "./editor-save-runner";
import { isFresh, readPendingSave, writePendingSave, type PendingSave, type SaveStorage } from "../lib/ligamagic/save-handoff";
import { asksForVerification } from "../lib/ligamagic/verification-page";
import { extractDeckId } from "../lib/deck/deck-id";

export interface ContentScriptDeps {
  url: URL;
  doc: Document;
  /** Where the global `deckbuilderView` choice is kept (chrome.storage.local). */
  store: KeyValueStore;
  /** Loads the ui.js chunk; only called when the deckbuilder is first shown. */
  loadUi: () => Promise<DeckbuilderUiModule>;
  /** The tab's sessionStorage, which carries a save between the deck page and the editor. */
  sessionStorage?: SaveStorage;
}

export interface RunningContentScript {
  captures: CaptureSource;
  host: DeckbuilderHost;
  openButton: OpenButton;
  /** "Deckbuilder Enhancer": shows the deckbuilder, loading ui.js the first time. */
  showDeckbuilder(): Promise<void>;
  /** "Ver página original": hides the deckbuilder and shows LigaMagic's page. */
  showOriginal(): void;
  /** Resolves once the stored view choice has been applied on load. */
  ready: Promise<void>;
  stop(): void;
}

/**
 * Runs on every LigaMagic page, adding the "Meus Decks" link to LigaMagic's
 * header. On anything but a deck view (`?view=dks/deck`) or a pending save on
 * the editor, that is all it does. On deck views it captures the page into an
 * in-memory emitter, then shows either the deckbuilder over the page or
 * LigaMagic's own page with a floating "Deckbuilder Enhancer" button, per the
 * remembered view choice. When LigaMagic answers with an anti-robot
 * verification in place of the deck, that page is left on screen, with
 * nothing over it, until the deck shows up.
 */
export function startContentScript(deps: ContentScriptDeps): RunningContentScript | undefined {
  const headerLink = isLigaMagicHost(deps.url) ? addHeaderLink(deps) : undefined;
  const pageKind = detectLigaMagicPage(deps.url);
  if (pageKind === "none") return undefined;
  if (pageKind === "editor") {
    if (deps.sessionStorage) runEditorSave({ url: deps.url, doc: deps.doc, storage: deps.sessionStorage });
    return undefined;
  }

  const captures = createCaptureEmitter();
  const stopWatching = watchPage(deps.doc.body, parseDeckPage, captures.publish);

  const host = createDeckbuilderHost(deps.doc);
  let mounted: MountedDeckbuilder | undefined;
  let mounting: Promise<void> | undefined;

  function ensureMounted(): Promise<void> {
    mounting ??= deps.loadUi().then((ui) => {
      mounted = ui.mount({
        host,
        pageUrl: deps.url.href,
        pageDocument: deps.doc,
        captures,
        showOriginal: () => {
          showOriginal();
          void setDeckbuilderView(deps.store, "original");
        },
      });
    });
    return mounting;
  }

  // Whether the page is a verification, to be solved before there is a deck.
  let verifying = false;

  function showOriginal(): void {
    host.hide();
    if (!verifying) openButton.show();
  }

  async function showDeckbuilder(): Promise<void> {
    if (verifying) return;
    openButton.hide();
    host.show();
    try {
      await ensureMounted();
    } catch (error) {
      // Never leave an empty overlay over LigaMagic's page: fall back to the
      // page itself, and let a later "Deckbuilder Enhancer" click try again.
      mounting = undefined;
      showOriginal();
      console.error("LigaMagic Deckbuilder Enhancer: failed to load the deckbuilder", error);
    }
  }

  const openButton = createOpenButton(() => {
    void setDeckbuilderView(deps.store, "deckbuilder");
    void showDeckbuilder();
  }, deps.doc);

  // A save coming back from LigaMagic's editor opens the deckbuilder, to show
  // the saved deck or restore the unsaved one, whatever view was remembered.
  const deckId = extractDeckId(deps.url);
  const returningSave = deckId && deps.sessionStorage ? takeReturningSave(deps.sessionStorage, deckId) : undefined;
  const showChosenView = () =>
    getDeckbuilderView(deps.store).then((view) =>
      view === "original" && returningSave?.status !== "submitted" && returningSave?.status !== "restore"
        ? showOriginal()
        : showDeckbuilder(),
    );

  // Solving it usually loads the page again. Checked on every capture all
  // the same: a captcha can be added late, and the deck can come in its place.
  const stopCheckingVerification = captures.subscribe((result) => {
    const asks = result.status === "unrecognized-page" && asksForVerification(deps.doc);
    if (asks === verifying) return;
    verifying = asks;
    if (asks) {
      host.hide();
      openButton.hide();
    } else void showChosenView();
  });
  const ready = showChosenView();

  return {
    captures,
    host,
    openButton,
    showDeckbuilder,
    showOriginal,
    ready,
    stop() {
      stopWatching();
      stopCheckingVerification();
      mounted?.unmount();
      host.destroy();
      openButton.destroy();
      headerLink?.destroy();
    },
  };
}

/**
 * The save this deck page comes back from. One the editor never sent (the
 * user left its verification, or its page didn't load) becomes a deck to
 * restore, so the edits it holds aren't lost.
 */
function takeReturningSave(storage: SaveStorage, deckId: string): PendingSave | undefined {
  const entry = readPendingSave(storage, deckId);
  if (entry?.status !== "pending" || !isFresh(entry, Date.now())) return entry;
  const restored: PendingSave = { ...entry, status: "restore" };
  try {
    writePendingSave(storage, deckId, restored);
  } catch {
    return entry;
  }
  return restored;
}

/** The link is an extra: if LigaMagic's header breaks it, the deckbuilder still runs. */
function addHeaderLink({ doc, url }: ContentScriptDeps): HeaderLink | undefined {
  try {
    return createHeaderLink(doc);
  } catch (error) {
    console.error("LigaMagic Deckbuilder Enhancer: failed to add the Meus Decks link", error);
    return undefined;
  }
}

// Guarded so the module can be imported under test without an extension runtime.
if (typeof chrome !== "undefined" && chrome.runtime?.getURL) {
  startContentScript({
    url: new URL(window.location.href),
    doc: document,
    store: new ChromeLocalStore(),
    sessionStorage: window.sessionStorage,
    loadUi: () => import(/* @vite-ignore */ chrome.runtime.getURL("ui.js")) as Promise<DeckbuilderUiModule>,
  });
}
