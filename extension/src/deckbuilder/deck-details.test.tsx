import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { formatById, unknownFormat } from "../lib/format/formats";
import type { HiddenSaveOutcome } from "../lib/ligamagic/hidden-editor-save";
import { pendingSaveKey } from "../lib/ligamagic/save-handoff";
import type { CapturedCard } from "../lib/deck/types";
import { DeckbuilderRoot, type DeckbuilderRootProps } from "./DeckbuilderRoot";

// The deck's name and format, changed in the deck bar and saved through
// LigaMagic's editor: the real deckbuilder, with the hidden editor and
// Scryfall stood in.
const save = vi.hoisted(() => vi.fn());
vi.mock("../lib/ligamagic/hidden-editor-save", () => ({
  createHiddenFrame: vi.fn(),
  preloadHiddenEditor: () => ({ save, dispose: () => {} }),
}));
vi.mock("../lib/messaging/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../lib/messaging/client")>()),
  backgroundClient: {
    lookupCards: async (names: string[]) =>
      Object.fromEntries(
        names.map((name) => [
          name,
          {
            status: "ok",
            card: {
              name,
              typeLine: name === "Xyris, the Writhing Storm" ? "Legendary Creature — Snake Leviathan" : "Instant",
              colorIdentity: [],
              cmc: 1,
              layout: "normal",
              legalInCommander: true,
              legalities: { commander: "legal", modern: name === "Sol Ring" ? "banned" : "legal" },
              scryfallId: name,
            },
          },
        ]),
      ),
  },
}));

const captured = (id: string, name: string, zone: CapturedCard["zone"], quantity = 1): CapturedCard => ({
  id,
  name,
  quantity,
  zone,
  pageLowestPrice: 1,
  pageImageUrl: undefined,
  pageManaCostSymbols: undefined,
  pageNamePt: undefined,
});
const COMMANDER_DECK = [
  captured("xyris", "Xyris, the Writhing Storm", "comandante"),
  captured("ring", "Sol Ring", "mainDeck"),
  captured("bolt", "Lightning Bolt", "mainDeck"),
];
const format = (id: string) => ({ label: formatById(id)!.label, rules: formatById(id)! });

async function open(props: Partial<DeckbuilderRootProps> = {}, cards = COMMANDER_DECK) {
  const result = { status: "ok" as const, cards };
  const view = render(
    <DeckbuilderRoot
      captures={{ subscribe: () => () => {}, latest: () => result }}
      pageUrl="https://www.ligamagic.com.br/?view=dks/deck&id=7"
      onShowOriginal={() => {}}
      canEdit
      deckName="Meu deck"
      deckFormat={format("9")}
      {...props}
    />,
  );
  await waitFor(() => expect(view.container.querySelector(".lmde-tab__body")).toBeTruthy());
  return view;
}

const nameButton = () => screen.getByRole("button", { name: /^Mudar o nome do deck/ });
const nameInput = () => screen.getByRole<HTMLInputElement>("textbox", { name: "Nome do deck" });
const formatSelect = () => screen.getByRole<HTMLSelectElement>("combobox", { name: "Formato do deck" });
const pickFormat = (id: string) => fireEvent.change(formatSelect(), { target: { value: id } });
const validation = () => screen.getByRole("button", { name: /^Validação:/ });
const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
function rename(name: string, key = "Enter") {
  fireEvent.click(nameButton());
  fireEvent.change(nameInput(), { target: { value: name } });
  fireEvent.keyDown(nameInput(), { key });
}
/** What the first save sent to LigaMagic's editor. */
const sent = () => save.mock.calls[0]![0];
/** Whether leaving the page would ask about unsaved edits. */
function unsaved() {
  const event = new Event("beforeunload", { cancelable: true });
  window.dispatchEvent(event);
  return event.defaultPrevented;
}
function zoneOf(container: HTMLElement, name: string) {
  const row = [...container.querySelectorAll(".lmde-tab__deck-list .lmde-card")].find((el) => el.textContent?.includes(name));
  return row?.closest("[data-zone]")?.getAttribute("data-zone");
}

beforeEach(() => {
  sessionStorage.clear();
  vi.stubGlobal("chrome", { storage: { local: { get: async () => ({}), set: async () => {} } }, runtime: {} });
  save.mockReset().mockReturnValue(new Promise<HiddenSaveOutcome>(() => {}));
});
afterEach(() => vi.unstubAllGlobals());

describe("the deck's name", () => {
  it("is edited in place: Enter keeps it, as an unsaved change, and 'Salvar' sends it", async () => {
    await open();
    expect(unsaved()).toBe(false);
    fireEvent.click(nameButton());
    expect(document.activeElement).toBe(nameInput());
    expect(nameInput().value).toBe("Meu deck");
    expect(nameInput().maxLength).toBe(70);
    fireEvent.change(nameInput(), { target: { value: "  Serpentes   do Caos " } });
    fireEvent.keyDown(nameInput(), { key: "Enter" });

    expect(nameButton().textContent).toBe("Serpentes do Caos");
    expect(document.activeElement).toBe(nameButton());
    expect(unsaved()).toBe(true);
    press("Salvar");
    expect(save).toHaveBeenCalledTimes(1);
    expect(sent().details).toEqual({ name: "Serpentes do Caos" });
  });

  it("Esc drops the edit; leaving the field keeps it; the saved name is no change", async () => {
    await open();
    rename("Outro", "Escape");
    expect(nameButton().textContent).toBe("Meu deck");
    expect(unsaved()).toBe(false);

    fireEvent.click(nameButton());
    fireEvent.change(nameInput(), { target: { value: "Outro" } });
    fireEvent.blur(nameInput());
    expect(nameButton().textContent).toBe("Outro");
    expect(unsaved()).toBe(true);

    rename("Meu deck");
    expect(unsaved()).toBe(false);
    press("Salvar");
    expect(sent().details).toBeUndefined();
  });

  it("can't be empty: Enter says so, leaving the field puts the name back", async () => {
    await open();
    rename("   ");
    expect(screen.getByRole("alert").textContent).toBe("O deck precisa de um nome.");
    expect(nameInput().getAttribute("aria-invalid")).toBe("true");
    fireEvent.blur(nameInput());
    expect(nameButton().textContent).toBe("Meu deck");
    expect(unsaved()).toBe(false);
  });
});

describe("the deck's format", () => {
  it("lists LigaMagic's formats, checks the deck by the new one at once, and is saved", async () => {
    await open();
    expect(formatSelect().value).toBe("9");
    expect(within(formatSelect()).getAllByRole("option")).toHaveLength(36);
    expect(document.querySelector(".lmde-total")?.textContent).not.toContain("500");

    pickFormat("35");
    expect(document.querySelector(".lmde-format-field__text")?.textContent).toBe("Commander 500");
    expect(screen.getByText(/^Formato mudado para Commander 500\. \d+ problemas? no deck\./)).toBeTruthy();
    expect(unsaved()).toBe(true);
    press("Salvar");
    expect(sent().details).toEqual({ formatId: "35" });

    pickFormat("9");
    expect(unsaved()).toBe(false);
  });

  it("without a commander, the commander goes to Main Deck, and returns with a format that has one", async () => {
    const { container } = await open();
    pickFormat("3");
    fireEvent.click(validation());
    expect(screen.getByRole("dialog", { name: "Validação do deck" }).textContent).toContain("banida em Modern");
    fireEvent.click(validation());
    expect(zoneOf(container, "Xyris")).toBe("mainDeck");
    press("Salvar");
    expect(sent()).toMatchObject({
      lists: { commander: "", main: "1 Xyris, the Writhing Storm\n1 Sol Ring\n1 Lightning Bolt" },
      details: { formatId: "3" },
    });
  });

  it("brings the commander back when the format does", async () => {
    const { container } = await open();
    pickFormat("3");
    pickFormat("9");
    expect(zoneOf(container, "Xyris")).toBe("comandante");
    expect(unsaved()).toBe(false);
  });

  it("into a singleton format, keeps every copy and points them out", async () => {
    await open({ deckFormat: format("3") }, [captured("bolt", "Lightning Bolt", "mainDeck", 4)]);
    pickFormat("9");
    fireEvent.click(validation());
    expect(screen.getByRole("dialog", { name: "Validação do deck" }).textContent).toContain("4 cópias: o limite é 1");
    press("Salvar");
    expect(sent().lists.main).toBe("4 Lightning Bolt");
  });

  it("keeps a saved format it doesn't know as a choice, to go back to", async () => {
    await open({ deckFormat: { label: "Formato Novo", rules: unknownFormat("Formato Novo") } });
    expect(formatSelect().value).toBe("");
    expect(formatSelect().selectedOptions[0]?.textContent).toBe("Formato Novo");
    pickFormat("9");
    pickFormat("");
    expect(document.querySelector(".lmde-format-field__text")?.textContent).toBe("Formato Novo");
    expect(unsaved()).toBe(false);
  });
});

it("a save LigaMagic refuses keeps the new name and format, and the next change clears its message", async () => {
  save.mockResolvedValue({ kind: "rejected", errors: { message: { title: "Limite de Cards", lines: ["Mínimo de 60."] }, lines: [] } });
  await open();
  rename("Outro");
  pickFormat("9");
  await act(async () => press("Salvar"));
  expect(screen.getByRole("alert").textContent).toContain("Limite de Cards");
  expect(nameButton().textContent).toBe("Outro");
  expect(unsaved()).toBe(true);
  rename("Mais um");
  expect(screen.queryByRole("alert")).toBeNull();
});

it("coming back from LigaMagic's editor restores the unsaved name and format", async () => {
  sessionStorage.setItem(
    pendingSaveKey("7"),
    JSON.stringify({
      createdAt: Date.now(),
      status: "restore",
      lists: { commander: "", partner: "", main: "", side: "", maybe: "" },
      details: { name: "Outro", formatId: "3" },
      workingCopy: [{ ...captured("opt", "Opt", "mainDeck"), enrichmentStatus: "pending" }],
      manualPrices: {},
    }),
  );
  await open();
  expect(nameButton().textContent).toBe("Outro");
  expect(formatSelect().value).toBe("3");
  expect(unsaved()).toBe(true);
});

it("on someone else's deck, name and format are plain text", async () => {
  const { container } = await open({ canEdit: false });
  const title = container.querySelector(".lmde-deckbar__title")!;
  expect(title.textContent).toBe("Meu deckCommander");
  expect(title.querySelector("button, select, input")).toBeNull();
});
