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
  "requestAnimationFrame",
  "cancelAnimationFrame",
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
const { cleanup, render, screen, waitFor } = await import(
  "@testing-library/react"
);
const userEvent = (await import("@testing-library/user-event")).default;
const { Collapsible, CollapsibleContent, CollapsibleTrigger } = await import(
  "../dist/index.js"
);

const h = React.createElement;

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

function createCollapsible(children, rootProps = {}, triggerProps = {}) {
  return h(
    Collapsible,
    rootProps,
    h(CollapsibleTrigger, { type: "button", ...triggerProps }, "Product details"),
    h(CollapsibleContent, null, children),
  );
}

test("Collapsible starts closed and exposes its content relationship when opened", async () => {
  const user = userEvent.setup();
  render(createCollapsible("Additional product information."));

  const trigger = screen.getByRole("button", { name: "Product details" });
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  assert.equal(screen.queryByText("Additional product information."), null);

  await user.click(trigger);

  const content = screen.getByText("Additional product information.");
  assert.equal(trigger.getAttribute("aria-expanded"), "true");
  assert.equal(trigger.dataset.state, "open");
  assert.equal(content.dataset.state, "open");
  assert.equal(trigger.getAttribute("aria-controls"), content.id);
});

test("Collapsible supports defaultOpen and uncontrolled toggling", async () => {
  const user = userEvent.setup();
  render(
    createCollapsible("Visible from the start.", {
      defaultOpen: true,
    }),
  );

  const trigger = screen.getByRole("button", { name: "Product details" });
  assert.equal(trigger.getAttribute("aria-expanded"), "true");
  screen.getByText("Visible from the start.");

  await user.click(trigger);
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  await waitFor(() => {
    assert.equal(screen.queryByText("Visible from the start."), null);
  });
});

test("Collapsible supports controlled state changes", async () => {
  const user = userEvent.setup();
  const onOpenChange = [];

  function ControlledCollapsible() {
    const [open, setOpen] = React.useState(false);

    return h(
      Collapsible,
      {
        open,
        onOpenChange(nextOpen) {
          onOpenChange.push(nextOpen);
          setOpen(nextOpen);
        },
      },
      h(CollapsibleTrigger, { type: "button" }, "Controlled details"),
      h(CollapsibleContent, null, "Controlled content."),
    );
  }

  render(h(ControlledCollapsible));
  const trigger = screen.getByRole("button", { name: "Controlled details" });
  await user.click(trigger);

  assert.deepEqual(onOpenChange, [true]);
  assert.equal(trigger.getAttribute("aria-expanded"), "true");
  screen.getByText("Controlled content.");
});

test("Collapsible trigger responds to Enter and Space", async () => {
  const user = userEvent.setup();
  render(createCollapsible("Keyboard content."));

  const trigger = screen.getByRole("button", { name: "Product details" });
  trigger.focus();
  await user.keyboard("{Enter}");
  assert.equal(trigger.getAttribute("aria-expanded"), "true");

  await user.keyboard(" ");
  await waitFor(() => {
    assert.equal(trigger.getAttribute("aria-expanded"), "false");
  });
});

test("disabled Collapsible cannot be opened and exposes disabled state", async () => {
  const user = userEvent.setup();
  render(createCollapsible("Disabled content.", { disabled: true }));

  const trigger = screen.getByRole("button", { name: "Product details" });
  assert.equal(trigger.disabled, true);
  assert.equal(trigger.dataset.disabled, "");
  assert.equal(trigger.dataset.state, "closed");

  await user.click(trigger);
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  assert.equal(screen.queryByText("Disabled content."), null);
});

test("nested Collapsible instances maintain independent state", async () => {
  const user = userEvent.setup();
  render(
    h(
      Collapsible,
      { defaultOpen: true },
      h(CollapsibleTrigger, { type: "button" }, "Folder"),
      h(
        CollapsibleContent,
        null,
        h(
          Collapsible,
          null,
          h(CollapsibleTrigger, { type: "button" }, "Nested folder"),
          h(CollapsibleContent, null, "Nested file."),
        ),
      ),
    ),
  );

  const outerTrigger = screen.getByRole("button", { name: "Folder" });
  const nestedTrigger = screen.getByRole("button", { name: "Nested folder" });
  assert.equal(outerTrigger.getAttribute("aria-expanded"), "true");
  assert.equal(nestedTrigger.getAttribute("aria-expanded"), "false");

  await user.click(nestedTrigger);
  assert.equal(outerTrigger.getAttribute("aria-expanded"), "true");
  assert.equal(nestedTrigger.getAttribute("aria-expanded"), "true");
  screen.getByText("Nested file.");

  await user.click(outerTrigger);
  await waitFor(() => {
    assert.equal(screen.queryByText("Nested file."), null);
  });
});
