/** The focused element, looking inside shadow roots (the deckbuilder lives in one). */
function deepActiveElement(): Element | null {
  let active = document.activeElement;
  while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
  return active;
}

/** Copies through a hidden text field and the browser's old copy command. */
function copyWithCommand(text: string): boolean {
  if (typeof document.execCommand !== "function") return false;
  const previous = deepActiveElement();
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.setAttribute("aria-hidden", "true");
  field.style.cssText = "position:fixed;left:-10000px;top:0;opacity:0;";
  // On <html>, outside <body>, so the deck page's capture observer doesn't see it.
  document.documentElement.append(field);
  try {
    field.focus({ preventScroll: true });
    field.select();
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
  }
}

/**
 * Copies text to the clipboard and says whether it worked. A browser that
 * has no Clipboard API, or refuses it (an app's WebView may), gets the old
 * copy command instead.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Refused: try the copy command.
  }
  return copyWithCommand(text);
}
