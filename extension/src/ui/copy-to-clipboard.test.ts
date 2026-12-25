import { afterEach, describe, expect, it, vi } from "vitest";
import { copyToClipboard } from "./copy-to-clipboard";

function stubClipboard(writeText: ((text: string) => Promise<void>) | undefined) {
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: writeText && { writeText } });
}
function stubCommand(command: ((name: string) => boolean) | undefined) {
  Object.defineProperty(document, "execCommand", { configurable: true, value: command });
}

afterEach(() => {
  stubClipboard(undefined);
  stubCommand(undefined);
  document.body.innerHTML = "";
});

describe("copyToClipboard", () => {
  it("uses the browser's clipboard", async () => {
    const writeText = vi.fn(async () => {});
    const command = vi.fn(() => true);
    stubClipboard(writeText);
    stubCommand(command);

    expect(await copyToClipboard("1 Sol Ring")).toBe(true);
    expect(writeText).toHaveBeenCalledWith("1 Sol Ring");
    expect(command).not.toHaveBeenCalled();
  });

  it.each([
    ["refuses", async () => Promise.reject(new Error("denied"))],
    ["is missing", undefined],
  ])("falls back to the copy command when the clipboard %s, and leaves no trace", async (_label, writeText) => {
    // The focused button sits in a shadow root, as in the deckbuilder.
    const host = document.body.appendChild(document.createElement("div"));
    const button = host.attachShadow({ mode: "open" }).appendChild(document.createElement("button"));
    button.focus();
    let copied: string | undefined;
    stubClipboard(writeText);
    stubCommand(() => {
      const field = document.activeElement as HTMLTextAreaElement;
      copied = field.value.slice(field.selectionStart, field.selectionEnd);
      return true;
    });

    expect(await copyToClipboard("1 Sol Ring\n12 Plains")).toBe(true);
    expect(copied).toBe("1 Sol Ring\n12 Plains");
    expect(document.querySelector("textarea")).toBeNull();
    expect(host.shadowRoot!.activeElement).toBe(button);
  });

  it("says when the browser refuses both", async () => {
    stubClipboard(async () => Promise.reject(new Error("denied")));
    stubCommand(() => false);
    expect(await copyToClipboard("x")).toBe(false);
    stubCommand(() => {
      throw new Error("denied");
    });
    expect(await copyToClipboard("x")).toBe(false);
    stubCommand(undefined);
    expect(await copyToClipboard("x")).toBe(false);
  });
});
