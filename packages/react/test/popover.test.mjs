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
Object.defineProperty(globalThis, "ResizeObserver", {
  configurable: true,
  value: class ResizeObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
});
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { act, cleanup, fireEvent, render, screen, waitFor } = await import(
  "@testing-library/react"
);
const userEvent = (await import("@testing-library/user-event")).default;
const {
  Popover,
  PopoverAnchor,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} = await import("../dist/index.js");

const h = React.createElement;

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

function createPopover(rootProps = {}, contentProps = {}, content = "Popover details") {
  return h(
    Popover,
    rootProps,
    h(PopoverTrigger, { type: "button" }, "Open popover"),
    h(
      PopoverContent,
      { "aria-label": "Popover details", ...contentProps },
      content,
    ),
  );
}

test("Popover opens from its trigger with accessible state and positioned content", async () => {
  const user = userEvent.setup();
  render(createPopover({}, { side: "top", align: "end" }));

  const trigger = screen.getByRole("button", { name: "Open popover" });
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  await user.click(trigger);

  const dialog = await screen.findByRole("dialog", { name: "Popover details" });
  assert.equal(trigger.getAttribute("aria-expanded"), "true");
  assert.equal(dialog.getAttribute("data-side"), "top");
  assert.equal(dialog.getAttribute("data-align"), "end");
});

test("Popover supports defaultOpen and keyboard activation", async () => {
  const user = userEvent.setup();
  render(createPopover({ defaultOpen: true }));

  const trigger = screen.getByRole("button", { name: "Open popover" });
  assert.ok(await screen.findByRole("dialog", { name: "Popover details" }));
  await user.keyboard("{Escape}");
  await waitFor(() => assert.equal(screen.queryByRole("dialog"), null));
  trigger.focus();
  await user.keyboard("{Enter}");
  assert.ok(await screen.findByRole("dialog", { name: "Popover details" }));
});

test("Popover closes on Escape and restores focus to its trigger", async () => {
  const user = userEvent.setup();
  render(createPopover());

  const trigger = screen.getByRole("button", { name: "Open popover" });
  await user.click(trigger);
  await screen.findByRole("dialog", { name: "Popover details" });
  await user.keyboard("{Escape}");

  await waitFor(() => assert.equal(screen.queryByRole("dialog"), null));
  assert.equal(document.activeElement, trigger);
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
});

test("Popover modal behavior can be enabled explicitly", async () => {
  const user = userEvent.setup();
  render(
    h(
      Popover,
      { modal: true },
      h(PopoverTrigger, { type: "button" }, "Open modal popover"),
      h(
        PopoverContent,
        { "aria-label": "Modal content" },
        h("button", { type: "button" }, "First action"),
        h("button", { type: "button" }, "Second action"),
      ),
    ),
  );

  await user.click(screen.getByRole("button", { name: "Open modal popover" }));
  const dialog = await screen.findByRole("dialog", { name: "Modal content" });
  assert.equal(dialog.getAttribute("aria-modal"), "true");
  await user.tab();
  assert.equal(document.activeElement, screen.getByRole("button", { name: "Second action" }));
  await user.tab();
  assert.equal(document.activeElement, screen.getByRole("button", { name: "First action" }));
});

test("rapid Popover open and Escape interactions leave it closed", async () => {
  const user = userEvent.setup();
  render(createPopover());
  const trigger = screen.getByRole("button", { name: "Open popover" });

  await user.click(trigger);
  await screen.findByRole("dialog", { name: "Popover details" });
  await user.keyboard("{Escape}");
  await waitFor(() => assert.equal(screen.queryByRole("dialog"), null));
  await user.click(trigger);
  assert.ok(await screen.findByRole("dialog", { name: "Popover details" }));
  await user.keyboard("{Escape}");
  await waitFor(() => assert.equal(screen.queryByRole("dialog"), null));
});

test("Popover dismisses on outside pointer interaction but remains open for inside clicks", async () => {
  const user = userEvent.setup();
  render(
    h(
      React.Fragment,
      null,
      createPopover(),
      h("button", { type: "button" }, "Outside"),
    ),
  );

  await user.click(screen.getByRole("button", { name: "Open popover" }));
  const dialog = await screen.findByRole("dialog", { name: "Popover details" });
  await user.click(dialog);
  assert.ok(screen.getByRole("dialog", { name: "Popover details" }));

  await act(async () => {
    fireEvent.pointerDown(screen.getByRole("button", { name: "Outside" }), {
      button: 0,
      pointerType: "mouse",
    });
  });
  await waitFor(() => assert.equal(screen.queryByRole("dialog"), null));
});

test("PopoverClose closes the content and controlled state is consumer-driven", async () => {
  const user = userEvent.setup();
  const onOpenChange = [];
  function ControlledPopover() {
    const [open, setOpen] = React.useState(false);
    return h(
      React.Fragment,
      null,
      h(
        Popover,
        {
          open,
          onOpenChange: (nextOpen) => {
            onOpenChange.push(nextOpen);
            setOpen(nextOpen);
          },
        },
        h(PopoverTrigger, { type: "button" }, "Toggle"),
        h(
          PopoverContent,
          { "aria-label": "Controlled content" },
          h("p", null, "Consumer-controlled"),
          h(PopoverClose, { type: "button" }, "Close"),
        ),
      ),
    );
  }

  render(h(ControlledPopover));
  await user.click(screen.getByRole("button", { name: "Toggle" }));
  assert.ok(await screen.findByRole("dialog", { name: "Controlled content" }));
  await user.click(screen.getByRole("button", { name: "Close" }));
  await waitFor(() => assert.equal(screen.queryByRole("dialog"), null));
  assert.deepEqual(onOpenChange, [true, false]);
});

test("Popover supports an independent anchor and RTL direction", async () => {
  const user = userEvent.setup();
  render(
    h(
      Popover,
      { dir: "rtl" },
      h(PopoverAnchor, null, h("span", null, "Anchored content")),
      h(PopoverTrigger, { type: "button" }, "Open anchored popover"),
      h(
        PopoverContent,
        { "aria-label": "RTL popover", side: "left" },
        "RTL content",
      ),
    ),
  );

  const trigger = screen.getByRole("button", { name: "Open anchored popover" });
  assert.equal(trigger.getAttribute("dir"), "rtl");
  await user.click(trigger);
  const content = await screen.findByRole("dialog", { name: "RTL popover" });
  assert.equal(content.getAttribute("dir"), "rtl");
});
