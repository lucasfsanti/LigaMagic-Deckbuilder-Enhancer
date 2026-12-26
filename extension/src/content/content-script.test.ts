import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { startContentScript, type ContentScriptDeps, type RunningContentScript } from "./content-script";
import { MemoryStore } from "../lib/scryfall/cache";
import { DECKBUILDER_HOST_ID } from "./deckbuilder-host";
import { OPEN_BUTTON_HOST_ID } from "./open-button";
import { HEADER_LINK_HOST_ID } from "./header-link";
import { DECKBUILDER_VIEW_KEY } from "./view-preference";
import type { DeckbuilderMountContext, DeckbuilderUiModule } from "./deckbuilder-contract";

const DECK_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=1";

function fakeUi() {
  const contexts: DeckbuilderMountContext[] = [];
  const unmount = vi.fn();
  const ui: DeckbuilderUiModule = {
    mount: vi.fn((context: DeckbuilderMountContext) => {
      contexts.push(context);
      return { unmount };
    }),
  };
  return { ui, contexts, unmount, loadUi: vi.fn(async () => ui) };
}

let running: RunningContentScript | undefined;

function start(overrides: Partial<ContentScriptDeps> & Pick<ContentScriptDeps, "loadUi">) {
  running = startContentScript({
    url: new URL(DECK_URL),
    doc: document,
    store: new MemoryStore(),
    ...overrides,
  });
  return running;
}

beforeEach(() => {
  document.body.innerHTML = '<div id="dk-val-1-1"><div class="pdeck-block"></div></div>';
});

afterEach(() => {
  running?.stop();
  running = undefined;
});

describe("the Meus Decks link in LigaMagic's header", () => {
  const HEADER = '<header id="main-header"><div class="l-header-logo"></div></header>';
  const link = () => document.getElementById(HEADER_LINK_HOST_ID);

  it("is added on any LigaMagic page, without the deckbuilder", () => {
    document.body.innerHTML = HEADER;
    const { loadUi } = fakeUi();
    expect(start({ url: new URL("https://www.ligamagic.com.br/?view=forum/mensagem&id=1"), loadUi })).toBeUndefined();
    expect(link()?.parentElement?.id).toBe("main-header");
    expect(loadUi).not.toHaveBeenCalled();
  });

  it("stays with the deckbuilder open and on the original page, and goes on stop", async () => {
    document.body.innerHTML = HEADER;
    const result = start({ loadUi: fakeUi().loadUi })!;
    await result.ready;
    expect(link()).not.toBeNull();
    result.showOriginal();
    expect(link()).not.toBeNull();
    result.stop();
    expect(link()).toBeNull();
  });

  it("is not added on another site", () => {
    document.body.innerHTML = HEADER;
    start({ url: new URL("https://example.com/?view=dks/decks"), loadUi: fakeUi().loadUi });
    expect(link()).toBeNull();
  });
});

describe("content script on other pages (task 1.4)", () => {
  it("does nothing on a LigaMagic page that is not a deck page", () => {
    const { loadUi } = fakeUi();
    const result = start({ url: new URL("https://www.ligamagic.com.br/?view=forum/mensagem&id=1"), loadUi });

    expect(result).toBeUndefined();
    expect(loadUi).not.toHaveBeenCalled();
    expect(document.getElementById(DECKBUILDER_HOST_ID)).toBeNull();
    expect(document.getElementById(OPEN_BUTTON_HOST_ID)).toBeNull();
  });
});

describe("content script on a deck page (tasks 1.3, 1.4, 3.1)", () => {
  it("captures the page into the emitter and shows the deckbuilder when no view choice is stored", async () => {
    const { loadUi, ui, contexts } = fakeUi();
    const result = start({ loadUi })!;
    await result.ready;

    expect(result.captures.latest()).toEqual({ status: "ok", cards: [], nameLanguage: "pt" });
    expect(loadUi).toHaveBeenCalledTimes(1);
    expect(ui.mount).toHaveBeenCalledTimes(1);
    expect(contexts[0]?.captures).toBe(result.captures);
    expect(contexts[0]?.pageUrl).toBe(DECK_URL);
    expect(result.host.isVisible()).toBe(true);
    expect(result.openButton.host.style.display).toBe("none");
  });


  it("shows the original page with the floating button, without loading ui.js, when 'original' was stored", async () => {
    const store = new MemoryStore();
    await store.set(DECKBUILDER_VIEW_KEY, "original");
    const { loadUi } = fakeUi();
    const result = start({ store, loadUi })!;
    await result.ready;

    expect(loadUi).not.toHaveBeenCalled();
    expect(result.host.isVisible()).toBe(false);
    expect(result.openButton.host.style.display).toBe("block");
    expect(result.openButton.button.textContent).toBe("Deckbuilder Enhancer");
  });

  it("'Deckbuilder Enhancer' loads the deckbuilder and persists the choice", async () => {
    const store = new MemoryStore();
    await store.set(DECKBUILDER_VIEW_KEY, "original");
    const { loadUi, ui } = fakeUi();
    const result = start({ store, loadUi })!;
    await result.ready;

    result.openButton.button.click();
    await vi.waitFor(() => expect(ui.mount).toHaveBeenCalledTimes(1));

    expect(result.host.isVisible()).toBe(true);
    expect(result.openButton.host.style.display).toBe("none");
    expect(await store.get(DECKBUILDER_VIEW_KEY)).toBe("deckbuilder");
  });

  it("'Ver página original' hides the deckbuilder, persists the choice, and switching back keeps the same mounted tree", async () => {
    const store = new MemoryStore();
    const { loadUi, ui, contexts, unmount } = fakeUi();
    const result = start({ store, loadUi })!;
    await result.ready;

    contexts[0]!.showOriginal();
    expect(result.host.isVisible()).toBe(false);
    expect(result.openButton.host.style.display).toBe("block");
    await vi.waitFor(async () => expect(await store.get(DECKBUILDER_VIEW_KEY)).toBe("original"));

    result.openButton.button.click();
    await vi.waitFor(() => expect(result.host.isVisible()).toBe(true));

    // The React tree (and so any unsaved edit in it) was never unmounted or remounted.
    expect(loadUi).toHaveBeenCalledTimes(1);
    expect(ui.mount).toHaveBeenCalledTimes(1);
    expect(unmount).not.toHaveBeenCalled();
  });

  it("falls back to LigaMagic's page if ui.js fails to load, and retries on the next click", async () => {
    const { ui } = fakeUi();
    const loadUi = vi
      .fn<() => Promise<DeckbuilderUiModule>>()
      .mockRejectedValueOnce(new Error("network"))
      .mockResolvedValue(ui);
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const result = start({ loadUi })!;
    await result.ready;

    expect(result.host.isVisible()).toBe(false);
    expect(result.openButton.host.style.display).toBe("block");

    result.openButton.button.click();
    await vi.waitFor(() => expect(ui.mount).toHaveBeenCalledTimes(1));
    expect(result.host.isVisible()).toBe(true);
    consoleError.mockRestore();
  });

  it("publishes a new capture when LigaMagic's page content changes", async () => {
    const { loadUi } = fakeUi();
    const result = start({ loadUi })!;
    await result.ready;
    const listener = vi.fn();
    result.captures.subscribe(listener);
    listener.mockClear();

    document.body.appendChild(document.createElement("div"));
    await vi.waitFor(() => expect(listener).toHaveBeenCalled());
  });
});

describe("content script and the save hand-off (ligamagic-deck-save)", () => {
  function sessionWith(entries: Record<string, unknown>) {
    const data = new Map(Object.entries(entries).map(([k, v]) => [k, JSON.stringify(v)]));
    return { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), removeItem: (k: string) => void data.delete(k) };
  }
  const saved = (status: string, createdAt = Date.now()) => ({
    createdAt,
    status,
    lists: { commander: "", partner: "", main: "1 Sol Ring", side: "", maybe: "" },
    workingCopy: [],
    manualPrices: {},
  });

  it("on the editor page, runs a pending save and mounts no deckbuilder", async () => {
    document.body.innerHTML = '<form id="formNewDeck"><textarea name="txt_deck"></textarea><input type="submit" name="btCadDeck"></form>';
    const submit = vi.spyOn(HTMLFormElement.prototype, "requestSubmit").mockImplementation(() => {});
    const { loadUi } = fakeUi();
    const result = start({
      url: new URL("https://www.ligamagic.com.br/?view=dks/editar&id=1"),
      loadUi,
      sessionStorage: sessionWith({ "ligamagic-deckbuilder-enhancer:pendingSave:1": saved("pending") }),
    });
    expect(result).toBeUndefined();
    expect(loadUi).not.toHaveBeenCalled();
    await vi.waitFor(() => expect(submit).toHaveBeenCalledTimes(1));
    expect(document.querySelector<HTMLTextAreaElement>('[name="txt_deck"]')?.value).toBe("1 Sol Ring");
    submit.mockRestore();
    document.getElementById("commander-500-save-overlay")?.remove();
  });

  it("on the editor page without a pending save, does nothing", () => {
    document.body.innerHTML = '<form id="formNewDeck"><textarea name="txt_deck">1 Island</textarea></form>';
    const html = document.body.innerHTML;
    const result = start({ url: new URL("https://www.ligamagic.com.br/?view=dks/editar&id=1"), loadUi: fakeUi().loadUi, sessionStorage: sessionWith({}) });
    expect(result).toBeUndefined();
    expect(document.body.innerHTML).toBe(html);
  });

  it.each(["submitted", "restore"])("opens the deckbuilder for a %s save coming back, even when 'original' was stored", async (status) => {
    const store = new MemoryStore();
    await store.set(DECKBUILDER_VIEW_KEY, "original");
    const { loadUi } = fakeUi();
    const result = start({ store, loadUi, sessionStorage: sessionWith({ "ligamagic-deckbuilder-enhancer:pendingSave:1": saved(status) }) })!;
    await result.ready;
    expect(loadUi).toHaveBeenCalledTimes(1);
    expect(result.host.isVisible()).toBe(true);
  });
});

describe("an anti-robot verification in place of the deck", () => {
  const VERIFICATION = '<div class="main-wrapper"><div class="cf-turnstile"></div></div>';
  const DECK = '<div id="dk-val-1-1"><div class="pdeck-block"></div></div>';
  const pendingKey = "ligamagic-deckbuilder-enhancer:pendingSave:1";

  it.each(["deckbuilder", "original"])("stays on screen with nothing over it, with '%s' stored", async (view) => {
    document.body.innerHTML = VERIFICATION;
    const store = new MemoryStore();
    await store.set(DECKBUILDER_VIEW_KEY, view);
    const { loadUi } = fakeUi();
    const result = start({ store, loadUi })!;
    await result.ready;
    expect(loadUi).not.toHaveBeenCalled();
    expect(result.host.isVisible()).toBe(false);
    expect(result.openButton.host.style.display).toBe("none");
    expect(document.querySelector("[data-lmde-hidden]")).toBeNull();
  });

  it("gives way to the deckbuilder when the deck comes in its place", async () => {
    document.body.innerHTML = VERIFICATION;
    const { loadUi } = fakeUi();
    const result = start({ loadUi })!;
    await result.ready;
    document.querySelector(".main-wrapper")!.outerHTML = DECK;
    await vi.waitFor(() => expect(loadUi).toHaveBeenCalledTimes(1));
    expect(result.host.isVisible()).toBe(true);
  });

  it("added late, takes the deckbuilder off the page", async () => {
    document.body.innerHTML = "<main></main>";
    const result = start({ loadUi: fakeUi().loadUi })!;
    await result.ready;
    expect(result.host.isVisible()).toBe(true);
    document.querySelector("main")!.innerHTML = VERIFICATION;
    await vi.waitFor(() => expect(result.host.isVisible()).toBe(false));
    expect(document.querySelector("main")!.hasAttribute("data-lmde-hidden")).toBe(false);
  });

  it("beside a deck (a login dialog's captcha), changes nothing", async () => {
    document.body.innerHTML = DECK + VERIFICATION;
    const { loadUi } = fakeUi();
    const result = start({ loadUi })!;
    await result.ready;
    expect(result.host.isVisible()).toBe(true);
  });

  it("restores the edits of a save the editor never sent", async () => {
    const data = new Map([
      [
        pendingKey,
        JSON.stringify({ createdAt: Date.now(), status: "pending", lists: { commander: "", partner: "", main: "", side: "", maybe: "" }, workingCopy: [], manualPrices: {} }),
      ],
    ]);
    const storage = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), removeItem: (k: string) => void data.delete(k) };
    await start({ loadUi: fakeUi().loadUi, sessionStorage: storage })!.ready;
    expect(JSON.parse(data.get(pendingKey)!).status).toBe("restore");
  });
});
