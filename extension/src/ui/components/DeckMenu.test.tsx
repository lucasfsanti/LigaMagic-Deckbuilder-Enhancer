// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { DeckMenu } from "./DeckMenu";

afterEach(cleanup);

const readEntries = () => [{ label: "Copiar Deck", element: document.createElement("a") }];

describe("DeckMenu", () => {
  it("has only LigaMagic's entries in the browser extension", () => {
    render(<DeckMenu readEntries={readEntries} />);
    fireEvent.click(screen.getByRole("button", { name: "Menu do deck" }));
    expect(screen.getAllByRole("menuitem").map((item) => item.textContent)).toEqual(["Copiar Deck"]);
  });

  it('ends with "Procurar atualização" in the Android app, which asks the app and closes the menu', () => {
    const onCheckForAppUpdate = vi.fn();
    render(<DeckMenu readEntries={readEntries} onCheckForAppUpdate={onCheckForAppUpdate} />);
    fireEvent.click(screen.getByRole("button", { name: "Menu do deck" }));
    expect(screen.getAllByRole("menuitem").map((item) => item.textContent)).toEqual(["Copiar Deck", "Procurar atualização"]);
    fireEvent.click(screen.getByRole("menuitem", { name: "Procurar atualização" }));
    expect(onCheckForAppUpdate).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).toBeNull();
  });
});
