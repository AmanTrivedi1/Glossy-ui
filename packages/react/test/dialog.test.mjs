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
  "HTMLFormElement",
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
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} = await import("../dist/index.js");

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

function createDialog(rootProps = {}, contentProps = {}) {
  return React.createElement(
    Dialog,
    rootProps,
    React.createElement(
      DialogTrigger,
      { type: "button" },
      "Open dialog",
    ),
    React.createElement(
      DialogPortal,
      null,
      React.createElement(DialogOverlay),
      React.createElement(
        DialogContent,
        contentProps,
        React.createElement(
          DialogHeader,
          null,
          React.createElement(DialogTitle, null, "Preferences"),
          React.createElement(
            DialogDescription,
            null,
            "Manage your preferences.",
          ),
        ),
        React.createElement("button", { type: "button" }, "First action"),
        React.createElement(
          DialogFooter,
          null,
          React.createElement(
            DialogClose,
            { asChild: true },
            React.createElement("button", { type: "button" }, "Done"),
          ),
        ),
      ),
    ),
  );
}

test("Dialog is closed by default and opens with accessible modal semantics", async () => {
  const user = userEvent.setup();
  render(createDialog());

  assert.equal(screen.queryByRole("dialog"), null);
  await user.click(screen.getByRole("button", { name: "Open dialog" }));

  const dialog = screen.getByRole("dialog", { name: "Preferences" });
  assert.equal(dialog.getAttribute("aria-modal"), "true");
  assert.ok(dialog.getAttribute("aria-describedby"));
  assert.ok(within(dialog).getByRole("button", { name: "Close dialog" }));
  assert.equal(dialog.contains(document.activeElement), true);
});

test("Dialog content is portalled and closes from its custom close control", async () => {
  const user = userEvent.setup();
  const { container } = render(createDialog());

  await user.click(screen.getByRole("button", { name: "Open dialog" }));
  const dialog = screen.getByRole("dialog", { name: "Preferences" });
  assert.equal(container.contains(dialog), false);
  assert.equal(document.body.contains(dialog), true);

  await user.click(within(dialog).getByRole("button", { name: "Done" }));
  assert.equal(screen.queryByRole("dialog"), null);
  assert.equal(document.activeElement, screen.getByRole("button", { name: "Open dialog" }));
});

test("Dialog Escape handling closes and restores focus to its trigger", async () => {
  const user = userEvent.setup();
  render(createDialog());

  const trigger = screen.getByRole("button", { name: "Open dialog" });
  await user.click(trigger);
  await user.keyboard("{Escape}");

  assert.equal(screen.queryByRole("dialog"), null);
  assert.equal(document.activeElement, trigger);
});

test("Dialog closes on overlay interaction", async () => {
  const user = userEvent.setup();
  render(createDialog());

  await user.click(screen.getByRole("button", { name: "Open dialog" }));
  await user.click(document.querySelector('[data-slot="dialog-overlay"]'));

  assert.equal(screen.queryByRole("dialog"), null);
});

test("Dialog traps keyboard focus within its modal content", async () => {
  const user = userEvent.setup();
  render(createDialog());

  await user.click(screen.getByRole("button", { name: "Open dialog" }));
  const dialog = screen.getByRole("dialog", { name: "Preferences" });
  await user.keyboard("{Tab}");
  await user.keyboard("{Tab}");
  await user.keyboard("{Tab}");

  assert.equal(dialog.contains(document.activeElement), true);
});

test("modal Dialog hides background content and releases it after closing", async () => {
  const user = userEvent.setup();
  const { container } = render(createDialog());

  await user.click(screen.getByRole("button", { name: "Open dialog" }));
  assert.equal(container.getAttribute("aria-hidden"), "true");
  assert.equal(document.body.getAttribute("data-scroll-locked"), "1");

  await user.keyboard("{Escape}");
  assert.equal(container.hasAttribute("aria-hidden"), false);
  assert.equal(document.body.hasAttribute("data-scroll-locked"), false);
});

test("controlled Dialog requests state changes without taking ownership", async () => {
  const user = userEvent.setup();
  const changes = [];
  render(createDialog({ onOpenChange: (open) => changes.push(open), open: false }));

  await user.click(screen.getByRole("button", { name: "Open dialog" }));

  assert.deepEqual(changes, [true]);
  assert.equal(screen.queryByRole("dialog"), null);
});

test("defaultOpen opens an uncontrolled Dialog and DialogClose dismisses it", async () => {
  const user = userEvent.setup();
  render(
    createDialog(
      { defaultOpen: true },
      { "aria-describedby": undefined },
    ),
  );

  const dialog = screen.getByRole("dialog", { name: "Preferences" });
  await user.click(within(dialog).getByRole("button", { name: "Done" }));
  assert.equal(screen.queryByRole("dialog"), null);
});

test("Dialog supports and hides its built-in close control", async () => {
  const user = userEvent.setup();
  render(createDialog({}, { showCloseButton: false }));

  await user.click(screen.getByRole("button", { name: "Open dialog" }));
  const dialog = screen.getByRole("dialog", { name: "Preferences" });

  assert.equal(
    within(dialog).queryByRole("button", { name: "Close dialog" }),
    null,
  );
  assert.equal(
    within(dialog).getByRole("button", { name: "Done" }) !== null,
    true,
  );
});

test("Dialog allows consumers to prevent Escape and outside dismissal", async () => {
  const user = userEvent.setup();
  render(
    createDialog(
      {},
      {
        onEscapeKeyDown: (event) => event.preventDefault(),
        onInteractOutside: (event) => event.preventDefault(),
      },
    ),
  );

  await user.click(screen.getByRole("button", { name: "Open dialog" }));
  await user.keyboard("{Escape}");
  assert.ok(screen.getByRole("dialog", { name: "Preferences" }));

  await user.click(document.querySelector('[data-slot="dialog-overlay"]'));
  assert.ok(screen.getByRole("dialog", { name: "Preferences" }));
});

test("closing the top nested Dialog leaves the parent Dialog open", async () => {
  const user = userEvent.setup();
  render(
    React.createElement(
      Dialog,
      null,
      React.createElement(DialogTrigger, { type: "button" }, "Open parent"),
      React.createElement(
        DialogPortal,
        null,
        React.createElement(DialogOverlay),
        React.createElement(
          DialogContent,
          null,
          React.createElement(DialogTitle, null, "Parent dialog"),
          React.createElement(
            DialogDescription,
            null,
            "Parent dialog description.",
          ),
          React.createElement(
            Dialog,
            null,
            React.createElement(
              DialogTrigger,
              { type: "button" },
              "Open nested",
            ),
            React.createElement(
              DialogPortal,
              null,
              React.createElement(DialogOverlay),
              React.createElement(
                DialogContent,
                null,
                React.createElement(DialogTitle, null, "Nested dialog"),
                React.createElement(
                  DialogDescription,
                  null,
                  "Nested dialog description.",
                ),
                React.createElement(
                  DialogClose,
                  { asChild: true },
                  React.createElement(
                    "button",
                    { type: "button" },
                    "Close nested",
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );

  await user.click(screen.getByRole("button", { name: "Open parent" }));
  const nestedTrigger = screen.getByRole("button", { name: "Open nested" });
  await user.click(nestedTrigger);
  assert.ok(screen.getByRole("dialog", { name: "Nested dialog" }));

  await user.keyboard("{Escape}");
  assert.equal(screen.queryByRole("dialog", { name: "Nested dialog" }), null);
  assert.ok(screen.getByRole("dialog", { name: "Parent dialog" }));
  assert.equal(document.activeElement, nestedTrigger);

  await user.keyboard("{Escape}");
  assert.equal(screen.queryByRole("dialog", { name: "Parent dialog" }), null);
});

test("Dialog size, RTL direction, sticky regions, and native attributes compose", async () => {
  const user = userEvent.setup();
  render(
    createDialog(
      {},
      {
        "aria-describedby": undefined,
        dir: "rtl",
        id: "rtl-dialog",
        size: "xl",
      },
    ),
  );

  await user.click(screen.getByRole("button", { name: "Open dialog" }));
  const dialog = screen.getByRole("dialog", { name: "Preferences" });
  assert.equal(dialog.id, "rtl-dialog");
  assert.equal(dialog.dir, "rtl");
  assert.equal(dialog.getAttribute("data-size"), "xl");
  assert.ok(document.getElementById(dialog.getAttribute("aria-describedby")));
  assert.ok(within(dialog).getByText("Manage your preferences."));
  assert.ok(dialog.querySelector('[data-slot="dialog-header"]'));
  assert.ok(dialog.querySelector('[data-slot="dialog-footer"]'));
});

test("Dialog uses modal semantics by default", async () => {
  const user = userEvent.setup();
  render(createDialog());

  await user.click(screen.getByRole("button", { name: "Open dialog" }));

  const dialog = screen.getByRole("dialog", { name: "Preferences" });
  assert.equal(dialog.getAttribute("aria-modal"), "true");
});

test("rapid close and reopen interactions preserve a usable dialog", async () => {
  const user = userEvent.setup();
  render(createDialog());

  const trigger = screen.getByRole("button", { name: "Open dialog" });
  await user.click(trigger);
  await user.keyboard("{Escape}");
  await user.click(trigger);

  assert.ok(screen.getByRole("dialog", { name: "Preferences" }));
});
