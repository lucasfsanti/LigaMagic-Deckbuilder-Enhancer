// "Selecionar", in each card's menu: picking cards of several zones in every view, copying
// them as a list to the real clipboard, the copy command when the Clipboard
// API is refused, leaving with Esc, the selection kept when LigaMagic's page
// changes (a new capture), dragging back after the mode, and a phone, where
// holding a card and letting go selects it, and holding and moving drags it.
import { launchWithFixtures, openPage, waitForDeckbuilder, expandZone, createReport, SAMPLE_DECK, DECK_URL } from "./lib/fixture-harness.mjs";

const report = createReport("verify-card-selection");
const shots = process.env.LMDE_SHOTS;
const shot = async (page, name) => shots && page.screenshot({ path: `${shots}/selection-${name}.png` });

const card = (page, name) => page.locator(".lmde-tab__deck-list [data-card-id]", { has: page.getByRole("checkbox", { name: `Selecionar ${name}`, exact: true }) });
const row = (page, name) => page.locator(".lmde-card", { hasText: name }).first();
const status = (page) => page.locator(".lmde-selection [role=status]").innerText();
const press = (page, name) => page.locator(".lmde-selection").getByRole("button", { name, exact: true }).click();
async function clipboard(page) {
  await page.waitForTimeout(150);
  return (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r/g, "");
}

async function desktop() {
  const { context, errors } = await launchWithFixtures({ pages: { [DECK_URL]: SAMPLE_DECK }, viewport: { width: 1600, height: 1000 } });
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: "https://www.ligamagic.com.br" });
  const page = await openPage(context, DECK_URL);
  await waitForDeckbuilder(page);
  await expandZone(page, "maybeboard");

  await row(page, "Sol Ring").getByRole("button", { name: "Ações para Sol Ring" }).click();
  await shot(page, "menu");
  await page.getByRole("menuitem", { name: "Selecionar" }).click();
  report.check("'Selecionar' in a card's menu turns the mode on with that card", /^1 carta selecionada/.test(await status(page)) && (await card(page, "Sol Ring").getByRole("checkbox").isChecked()));
  await press(page, "Limpar");
  report.check("'Copiar lista' is disabled with nothing selected", await page.getByRole("button", { name: "Copiar lista" }).isDisabled());
  await card(page, "Sol Ring").click();
  await card(page, "Forest").click();
  await card(page, "Rhystic Study").click();
  await card(page, "Xyris, the Writhing Storm").click();
  report.check("the bar counts the selected cards, copies included", /^13 cartas selecionadas/.test(await status(page)), await status(page));

  // LigaMagic's page changes under the deckbuilder: a new capture.
  await page.evaluate(() => document.querySelector("#dk-val-1-1").append(document.createElement("div")));
  await page.waitForTimeout(300);
  report.check("a change in LigaMagic's page keeps the selection", /^13 cartas/.test(await status(page)));

  await press(page, "Copiar lista");
  const list = await clipboard(page);
  report.check(
    "the list reaches the clipboard, in deck order",
    list === "1 Xyris, the Writhing Storm\n1 Sol Ring\n10 Forest\n1 Rhystic Study",
    JSON.stringify(list),
  );
  report.check("the bar says 'Lista copiada'", /Lista copiada/.test(await status(page)));
  await shot(page, "list");

  for (const view of ["Pilhas", "Grade", "Grade Compacta"]) {
    await page.getByRole("radio", { name: view }).first().click();
    const kept = await card(page, "Sol Ring").getByRole("checkbox").isChecked();
    // Near its top: in the stacks only the name bar is in view.
    await card(page, "Counterspell").click({ position: { x: 60, y: 14 } });
    const picked = await card(page, "Counterspell").getByRole("checkbox").isChecked();
    await page.waitForTimeout(150);
    await shot(page, view.replace(" ", "-").toLowerCase());
    await card(page, "Counterspell").getByRole("checkbox").click();
    const unpicked = !(await card(page, "Counterspell").getByRole("checkbox").isChecked());
    report.check(`${view}: selection kept, a click on the card picks it, on its checkbox unpicks it`, kept && picked && unpicked);
  }
  await page.getByRole("radio", { name: "Texto" }).first().click();

  // Keyboard: Space on the focused checkbox.
  await card(page, "Brainstorm").getByRole("checkbox").focus();
  await page.keyboard.press("Space");
  report.check("Space picks the focused card", await card(page, "Brainstorm").getByRole("checkbox").isChecked());

  // The Clipboard API refused, as in a WebView: the copy command does it.
  await press(page, "Limpar");
  await card(page, "Ponder").click();
  const world = await context.newCDPSession(page);
  const worlds = [];
  world.on("Runtime.executionContextCreated", ({ context: c }) => worlds.push(c));
  await world.send("Runtime.enable");
  const isolated = worlds.find((c) => c.auxData?.type === "isolated" && c.origin.startsWith("chrome-extension://"));
  await world.send("Runtime.evaluate", {
    contextId: isolated.id,
    expression: "Clipboard.prototype.writeText = () => Promise.reject(new DOMException('Write permission denied.', 'NotAllowedError'))",
  });
  await press(page, "Copiar lista");
  report.check("with the Clipboard API refused, the list is still copied", (await clipboard(page)) === "1 Ponder" && /Lista copiada/.test(await status(page)));
  await world.send("Runtime.evaluate", { contextId: isolated.id, expression: "Document.prototype.execCommand = () => false" });
  await press(page, "Copiar lista");
  await page.waitForTimeout(150);
  report.check("with both refused, the bar says so", /Não foi possível copiar/.test(await status(page)));
  await shot(page, "failed");

  await page.keyboard.press("Escape");
  report.check("Esc leaves the mode", (await page.locator(".lmde-selection").count()) === 0 && (await page.getByRole("checkbox").count()) === 0);

  // Outside the mode, a drag still moves a card and "⋮" still opens the menu.
  const maybe = page.locator(".lmde-zone[data-zone='maybeboard']");
  await maybe.scrollIntoViewIfNeeded();
  const source = await row(page, "Counterspell").locator(".lmde-card__name").boundingBox();
  const target = await maybe.locator(".lmde-zone__dropzone").boundingBox();
  await page.mouse.move(source.x + 20, source.y + source.height / 2);
  await page.mouse.down();
  await page.mouse.move(source.x + 40, source.y + source.height / 2 + 10, { steps: 5 });
  await page.mouse.move(target.x + target.width / 2, target.y + target.height - 10, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(400);
  report.check("after the mode, a drag still moves a card", (await maybe.locator(".lmde-card", { hasText: "Counterspell" }).count()) === 1);
  await row(page, "Sol Ring").getByRole("button").click();
  report.check("after the mode, '⋮' still opens the card's menu", (await page.getByRole("menu", { name: "Ações para Sol Ring" }).count()) === 1);
  await context.close();
  return errors;
}

// The user's own deck, at a phone's width.
const PHONE_DECK = SAMPLE_DECK.replace("<head>", '<head><meta name="viewport" content="width=device-width, initial-scale=1">').replace(
  '<div class="leftblock">',
  '<div class="leftblock"><a href="/?view=dks/editar&amp;id=1">Editar Deck</a>',
);

async function phone() {
  const { context, errors } = await launchWithFixtures({
    pages: { [DECK_URL]: PHONE_DECK },
    viewport: { width: 360, height: 740 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  });
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: "https://www.ligamagic.com.br" });
  const page = await openPage(context, DECK_URL);
  await waitForDeckbuilder(page);
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const before = await overflow();
  await shot(page, "phone-before");
  await row(page, "Llanowar Elves").locator(".lmde-card__name").tap();
  await page.waitForTimeout(400);
  await shot(page, "phone-sheet");
  await page.locator("dialog").getByRole("button", { name: "Selecionar" }).tap();
  report.check("phone: 'Selecionar' in the card's sheet turns the mode on with that card", /^1 carta /.test(await status(page)) && (await page.locator("dialog[open]").count()) === 0);
  // On the quantity, which outside the mode is a field that opens the keyboard.
  await card(page, "Birds of Paradise").locator(".lmde-qty").tap();
  report.check("phone: a tap picks the card instead of opening its sheet", /^2 cartas/.test(await status(page)) && (await page.locator("dialog[open]").count()) === 0);
  await page.locator(".lmde-selection").getByRole("button", { name: "Copiar lista" }).tap();
  report.check("phone: the list is copied", (await clipboard(page)) === "1 Birds of Paradise\n1 Llanowar Elves");
  await shot(page, "phone-list");
  const box = await page.locator(".lmde-selection").boundingBox();
  report.check("phone: the bar fits the screen", box.x >= 0 && box.x + box.width <= 360 && box.y + box.height <= 740 && (await overflow()) <= before);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByRole("button", { name: "Exibição" }).tap();
  await page.getByRole("radio", { name: "Pilhas" }).last().tap();
  // A tap outside closes the menu.
  await page.touchscreen.tap(30, 190);
  await page.waitForTimeout(200);
  await shot(page, "phone-stacks");
  await page.locator(".lmde-selection").getByRole("button", { name: "Sair da seleção" }).tap();
  report.check("phone: '✕' leaves the mode", (await page.locator(".lmde-selection").count()) === 0);

  // Real touches: hold and let go selects; hold and move drags; a swipe scrolls.
  await page.getByRole("button", { name: "Exibição" }).tap();
  await page.getByRole("radio", { name: "Texto" }).last().tap();
  await page.getByRole("button", { name: "Exibição" }).tap();
  const cdp = await context.newCDPSession(page);
  const touch = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
  const middle = async (name) => {
    const b = await row(page, name).locator(".lmde-card__name").boundingBox();
    return [b.x + 40, b.y + b.height / 2];
  };
  const creatures = () => page.locator(".lmde-group", { hasText: "Criaturas" }).first().locator(".lmde-card__name").allTextContents();
  const selecting = async () => (await page.locator(".lmde-selection").count()) === 1;
  const order = (await creatures()).join();
  for (const ms of [320, 900]) {
    const [x, y] = await middle("Elvish Mystic");
    await touch("touchStart", x, y);
    await page.waitForTimeout(ms / 2);
    await touch("touchMove", x + 2, y + 3);
    await page.waitForTimeout(ms / 2);
    const lifted = (await page.locator(".lmde-drag-overlay").count()) === 1;
    await touch("touchEnd");
    await page.waitForTimeout(300);
    report.check(
      `phone: a card held ${ms} ms and let go in place is selected`,
      lifted && (await selecting()) && /^1 carta /.test(await status(page)) && (await card(page, "Elvish Mystic").getByRole("checkbox").isChecked()) && (await page.locator("dialog[open]").count()) === 0,
    );
    if (ms === 900) {
      const [x2, y2] = await middle("Fyndhorn Elves");
      await touch("touchStart", x2, y2);
      await page.waitForTimeout(900);
      await touch("touchEnd");
      await page.waitForTimeout(200);
      report.check("phone: while selecting, holding another card picks it", /^2 cartas/.test(await status(page)) && (await page.locator("dialog[open]").count()) === 0);
    }
    await press(page, "Sair da seleção");
  }
  report.check("phone: holding doesn't reorder", (await creatures()).join() === order);
  {
    const [x, y] = await middle("Birds of Paradise");
    const [, to] = await middle("Llanowar Elves");
    await touch("touchStart", x, y);
    await page.waitForTimeout(400);
    for (let i = 1; i <= 10; i++) {
      await touch("touchMove", x, y + ((to - y) * i) / 10);
      await page.waitForTimeout(20);
    }
    await page.waitForTimeout(200);
    await touch("touchEnd");
    await page.waitForTimeout(400);
    report.check("phone: a card held and moved is reordered, not selected", (await creatures()).join() !== order && !(await selecting()), (await creatures()).join(" | "));
  }
  {
    const [x, y] = await middle("Lightning Bolt");
    await touch("touchStart", x, y);
    for (let i = 1; i <= 8; i++) await touch("touchMove", x, y - i * 30);
    await touch("touchEnd");
    await page.waitForTimeout(400);
    report.check("phone: a swipe still scrolls the page", (await page.evaluate(() => window.scrollY)) > 50 && !(await selecting()));
  }
  await context.close();
  return errors;
}

// One after the other: they share the system's clipboard.
report.finish([...(await desktop()), ...(await phone())]);
