import assert from "node:assert/strict";
import test, { afterEach } from "node:test";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  pretendToBeVisual: true,
  url: "http://localhost",
});

for (const key of [
  "window",
  "document",
  "HTMLElement",
  "Element",
  "Node",
  "NodeFilter",
  "MutationObserver",
  "getComputedStyle",
  "MouseEvent",
  "Event",
  "CustomEvent",
  "KeyboardEvent",
  "FocusEvent",
]) {
  Object.defineProperty(globalThis, key, {
    configurable: true,
    value: key === "window" ? dom.window : dom.window[key],
  });
}

Object.defineProperty(globalThis, "navigator", {
  configurable: true,
  value: dom.window.navigator,
});
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { cleanup, render, screen, within } = await import(
  "@testing-library/react"
);
const userEvent = (await import("@testing-library/user-event")).default;
const {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} = await import("../dist/index.js");

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

function createSheet({
  side = "right",
  size = "md",
  showCloseButton = true,
} = {}) {
  return React.createElement(
    Sheet,
    null,
    React.createElement(
      SheetTrigger,
      { type: "button" },
      "Open sheet",
    ),
    React.createElement(
      SheetContent,
      { side, size, showCloseButton },
      React.createElement(SheetTitle, null, "Preferences"),
      React.createElement(
        SheetDescription,
        null,
        "Manage your preferences.",
      ),
      React.createElement("button", { type: "button" }, "First action"),
      React.createElement(SheetClose, { type: "button" }, "Done"),
    ),
  );
}

test("Sheet opens as an accessible dialog and restores focus after Escape", async () => {
  const user = userEvent.setup();
  render(createSheet());

  const trigger = screen.getByRole("button", { name: "Open sheet" });
  await user.click(trigger);

  const dialog = screen.getByRole("dialog", { name: "Preferences" });
  assert.equal(dialog.getAttribute("aria-describedby") !== null, true);
  assert.equal(document.activeElement, screen.getByRole("button", { name: "First action" }));

  await user.keyboard("{Escape}");

  assert.equal(screen.queryByRole("dialog"), null);
  assert.equal(document.activeElement, trigger);
});

test("Sheet traps keyboard focus within its content", async () => {
  const user = userEvent.setup();
  render(createSheet());

  await user.click(screen.getByRole("button", { name: "Open sheet" }));
  const dialog = screen.getByRole("dialog");

  await user.keyboard("{Tab}");
  await user.keyboard("{Tab}");

  assert.equal(dialog.contains(document.activeElement), true);
});

test("Sheet closes when its overlay is activated", async () => {
  const user = userEvent.setup();
  render(createSheet());

  await user.click(screen.getByRole("button", { name: "Open sheet" }));
  await user.click(document.querySelector('[data-slot="sheet-overlay"]'));

  assert.equal(screen.queryByRole("dialog"), null);
});

test("Sheet built-in close button dismisses the dialog", async () => {
  const user = userEvent.setup();
  render(createSheet());

  await user.click(screen.getByRole("button", { name: "Open sheet" }));
  await user.click(screen.getByRole("button", { name: "Close sheet" }));

  assert.equal(screen.queryByRole("dialog"), null);
});

test("Sheet supports controlled open state", async () => {
  const user = userEvent.setup();

  function ControlledSheet() {
    const [open, setOpen] = React.useState(false);

    return React.createElement(
      React.Fragment,
      null,
      React.createElement(
        "button",
        { onClick: () => setOpen(true), type: "button" },
        "Open externally",
      ),
      React.createElement(
        Sheet,
        { open, onOpenChange: setOpen },
        React.createElement(
          SheetContent,
          { "aria-describedby": undefined },
          React.createElement(SheetTitle, null, "Controlled preferences"),
          React.createElement(
            SheetClose,
            { type: "button" },
            "Close controlled Sheet",
          ),
        ),
      ),
    );
  }

  render(React.createElement(ControlledSheet));
  await user.click(screen.getByRole("button", { name: "Open externally" }));
  assert.ok(screen.getByRole("dialog", { name: "Controlled preferences" }));

  await user.click(
    screen.getByRole("button", { name: "Close controlled Sheet" }),
  );
  assert.equal(screen.queryByRole("dialog"), null);
});

test("Sheet supports all placement and size options", async (t) => {
  const user = userEvent.setup();

  for (const [side, size] of [
    ["top", "sm"],
    ["right", "md"],
    ["bottom", "lg"],
    ["left", "full"],
  ]) {
    await t.test(`${side} placement with ${size} size`, async () => {
      render(createSheet({ side, size }));
      await user.click(screen.getByRole("button", { name: "Open sheet" }));

      const dialog = screen.getByRole("dialog", { name: "Preferences" });
      assert.equal(dialog.getAttribute("data-side"), side);
      assert.equal(dialog.getAttribute("data-size"), size);
      assert.equal(
        dialog.style.getPropertyValue("--glossy-sheet-size"),
        { sm: "24rem", md: "32rem", lg: "40rem", full: "100dvh" }[size],
      );
      cleanup();
    });
  }
});

test("Sheet keeps its modal overlay when the built-in close button is omitted", async () => {
  const user = userEvent.setup();
  render(createSheet({ showCloseButton: false }));

  await user.click(screen.getByRole("button", { name: "Open sheet" }));

  const dialog = screen.getByRole("dialog", { name: "Preferences" });
  assert.ok(document.querySelector('[data-slot="sheet-overlay"]'));
  assert.equal(
    within(dialog).queryByRole("button", { name: "Close sheet" }),
    null,
  );
});
