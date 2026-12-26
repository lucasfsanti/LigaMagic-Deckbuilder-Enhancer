// Saves from the deck page through LigaMagic's own editor, loaded in a
// hidden same-origin frame as the deck loads (preloadHiddenEditor), so a
// save only fills and submits the frame's form; LigaMagic's validation and
// request run as on its editor page. The tab never leaves the deck page.
// Nothing is retried: every outcome other than "saved" goes back to the user.

import { fillForm, keepEditorCommanderOrder, readEditorErrors, showsRejection, submitForm, type EditorErrors } from "./editor-form";
import { asksForVerification } from "./verification-page";
import type { SaveDetails, SaveLineCardIds, SaveLists } from "./save-handoff";

/**
 * How long the hidden editor may take to finish loading. Past it, a form
 * already there is filled and sent anyway; with no form, nothing is sent.
 */
export const HIDDEN_FORM_TIMEOUT_MS = 30000;
/** How long LigaMagic may take to answer the submitted form. */
export const HIDDEN_ANSWER_TIMEOUT_MS = 30000;

/**
 * How long a verification may stay in the hidden editor before the save gives
 * up on it: one the browser passes by itself moves on within this time.
 */
export const HIDDEN_VERIFICATION_GRACE_MS = 3000;

export type HiddenSaveUnavailable =
  /** LigaMagic's form never appeared: nothing was submitted. */
  | "no-editor"
  /** LigaMagic asks for an anti-robot verification, which the user can't see in the hidden frame: not saved. */
  | "verification"
  /** The frame ended on a page that is neither the editor nor the deck (a login). */
  | "unexpected-page"
  /** No answer after submitting: the save may or may not have gone through. */
  | "no-answer";

export type HiddenSaveOutcome =
  | { kind: "saved" }
  | { kind: "rejected"; errors: EditorErrors }
  | { kind: "unavailable"; reason: HiddenSaveUnavailable };

/** The hidden frame, as the save sees it. */
export interface HiddenFrame {
  /** The frame's current document, when loaded and readable. */
  readonly document: Document | undefined;
  /** The frame's current URL, when readable. */
  readonly href: string | undefined;
  onLoad(listener: () => void): () => void;
  remove(): void;
}

/**
 * An off-screen, invisible frame at a desktop size, so LigaMagic's scripts lay
 * out as usual. Appended to `<html>`, outside `<body>`, so the deck page's
 * capture observer doesn't see it.
 */
export function createHiddenFrame(hostDoc: Document, url: string): HiddenFrame {
  const iframe = hostDoc.createElement("iframe");
  iframe.setAttribute("aria-hidden", "true");
  iframe.tabIndex = -1;
  iframe.title = "LigaMagic Deckbuilder Enhancer: salvando no LigaMagic";
  iframe.style.cssText =
    "position:fixed;left:-10000px;top:0;width:1280px;height:900px;border:0;visibility:hidden;pointer-events:none;";
  iframe.src = url;
  hostDoc.documentElement.append(iframe);
  return {
    get document() {
      try {
        return iframe.contentDocument ?? undefined;
      } catch {
        return undefined;
      }
    },
    get href() {
      try {
        return iframe.contentWindow?.location.href;
      } catch {
        return undefined;
      }
    },
    onLoad(listener) {
      iframe.addEventListener("load", listener);
      return () => iframe.removeEventListener("load", listener);
    },
    remove() {
      iframe.remove();
    },
  };
}

export interface HiddenSaveOptions {
  frame: HiddenFrame;
  lists: SaveLists;
  lineCardIds?: SaveLineCardIds;
  /** The deck's new name and format, if changed. */
  details?: SaveDetails;
  formTimeoutMs?: number;
  answerTimeoutMs?: number;
  verificationGraceMs?: number;
  /** How often to look for the form while the editor loads, and for a verification. */
  pollMs?: number;
}

function viewOf(href: string | undefined): string | undefined {
  if (!href) return undefined;
  try {
    return new URL(href).searchParams.get("view") ?? undefined;
  } catch {
    return undefined;
  }
}

export function saveInHiddenEditor({
  frame,
  lists,
  lineCardIds,
  details,
  formTimeoutMs = HIDDEN_FORM_TIMEOUT_MS,
  answerTimeoutMs = HIDDEN_ANSWER_TIMEOUT_MS,
  verificationGraceMs = HIDDEN_VERIFICATION_GRACE_MS,
  pollMs = 200,
}: HiddenSaveOptions): Promise<HiddenSaveOutcome> {
  return new Promise((resolve) => {
    let submitted = false;
    let settled = false;
    const timers: Array<ReturnType<typeof setTimeout>> = [];

    const finish = (outcome: HiddenSaveOutcome) => {
      if (settled) return;
      settled = true;
      timers.forEach(clearTimeout);
      clearInterval(poll);
      clearInterval(verificationPoll);
      offLoad();
      frame.remove();
      resolve(outcome);
    };

    // Step 1: LigaMagic's form, once its page has finished loading. The form
    // shows before the scripts that check and send it (its onsubmit calls
    // LigaMagic's `mydecks`): sent earlier, as on a slow phone, it went out
    // unchecked and LigaMagic answered with the editor again, unsaved.
    // `force`: the time is up, so a form already there goes anyway.
    const tryForm = (force = false) => {
      if (submitted || settled) return;
      const doc = frame.document;
      const form = doc?.querySelector<HTMLFormElement>("form#formNewDeck");
      if (!doc || !form) return;
      if (!force && doc.readyState !== "complete") return;
      submitted = true;
      clearInterval(poll);
      // Step 2: LigaMagic's fields and button.
      try {
        ({ lists, lineCardIds } = keepEditorCommanderOrder(form, lists, lineCardIds));
        fillForm(form, { lists, details });
        submitForm(form);
      } catch {
        finish({ kind: "unavailable", reason: "no-answer" });
        return;
      }
      // Step 3: its validation stopped the submit and says why.
      if (showsRejection(doc)) {
        finish({ kind: "rejected", errors: readEditorErrors(doc, lists, lineCardIds) });
        return;
      }
      timers.push(setTimeout(() => finish({ kind: "unavailable", reason: "no-answer" }), answerTimeoutMs));
    };

    // A verification in the frame, before the form or in answer to it.
    const verifying = () => {
      const doc = frame.document;
      return doc !== undefined && !doc.querySelector("form#formNewDeck") && asksForVerification(doc);
    };
    let verifyingMs = 0;
    const verificationPoll = setInterval(() => {
      verifyingMs = verifying() ? verifyingMs + pollMs : 0;
      if (verifyingMs >= verificationGraceMs) finish({ kind: "unavailable", reason: "verification" });
    }, pollMs);

    // A preloaded frame that already ended on another page (a login) won't
    // show the form.
    const startView = viewOf(frame.href);
    if (startView !== undefined && startView !== "dks/editar" && frame.document?.readyState === "complete" && !verifying()) {
      clearInterval(verificationPoll);
      frame.remove();
      resolve({ kind: "unavailable", reason: "unexpected-page" });
      return;
    }

    const poll = setInterval(tryForm, pollMs);
    timers.push(
      setTimeout(() => {
        tryForm(true);
        if (!submitted) finish({ kind: "unavailable", reason: "no-editor" });
      }, formTimeoutMs),
    );

    // Step 4: where the submitted form leads.
    const offLoad = frame.onLoad(() => {
      if (verifying()) return;
      const view = viewOf(frame.href);
      if (!submitted) {
        if (view !== undefined && view !== "dks/editar") finish({ kind: "unavailable", reason: "unexpected-page" });
        else tryForm();
        return;
      }
      const doc = frame.document;
      if (view === "dks/deck") finish({ kind: "saved" });
      else if (view === "dks/editar") {
        // The editor again, re-rendered: not saved. An editor URL without the
        // form is a step on the way (a page that redirects by script): wait.
        if (doc?.querySelector("form#formNewDeck")) finish({ kind: "rejected", errors: readEditorErrors(doc, lists, lineCardIds) });
      } else finish({ kind: "unavailable", reason: "unexpected-page" });
    });

    tryForm();
  });
}

/** How long a preloaded editor is used for; an older one is loaded again, in case its form went stale. */
export const PRELOADED_EDITOR_MAX_AGE_MS = 15 * 60 * 1000;

/** LigaMagic's editor, loaded ahead in a hidden frame and ready to save. */
export interface PreloadedEditor {
  /**
   * Fills and sends the editor's form. A frame is used once: after a save
   * that didn't go through, a fresh editor loads for the next try.
   */
  save(input: { lists: SaveLists; lineCardIds?: SaveLineCardIds; details?: SaveDetails }): Promise<HiddenSaveOutcome>;
  /** Removes the hidden frame. */
  dispose(): void;
}

export interface PreloadOptions {
  now?: () => number;
  maxAgeMs?: number;
  /** Passed on to each save (tests). */
  saveOptions?: Omit<HiddenSaveOptions, "frame" | "lists" | "lineCardIds" | "details">;
}

/**
 * Starts loading LigaMagic's editor in a hidden frame right away, so that
 * "Salvar" finds its form loaded, with LigaMagic's scripts ready to check
 * and send it.
 */
export function preloadHiddenEditor(createFrame: () => HiddenFrame, options: PreloadOptions = {}): PreloadedEditor {
  const now = options.now ?? Date.now;
  const maxAgeMs = options.maxAgeMs ?? PRELOADED_EDITOR_MAX_AGE_MS;
  let disposed = false;
  let frame: HiddenFrame | undefined;
  let loadedAt = 0;
  const load = () => {
    frame = createFrame();
    loadedAt = now();
  };
  load();

  return {
    save({ lists, lineCardIds, details }) {
      if (!frame || now() - loadedAt > maxAgeMs) {
        frame?.remove();
        load();
      }
      const used = frame!;
      frame = undefined;
      return saveInHiddenEditor({ ...options.saveOptions, frame: used, lists, lineCardIds, details }).then((outcome) => {
        if (outcome.kind !== "saved" && !disposed) load();
        return outcome;
      });
    },
    dispose() {
      disposed = true;
      frame?.remove();
      frame = undefined;
    },
  };
}
