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
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} = await import("../dist/index.js");

const h = React.createElement;

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

function createTooltip(rootProps = {}, triggerProps = {}, contentProps = {}) {
  return h(
    TooltipProvider,
    { delayDuration: 0 },
    h(
      Tooltip,
      rootProps,
      h(TooltipTrigger, { type: "button", ...triggerProps }, "More info"),
      h(
        TooltipContent,
        contentProps,
        "Additional information",
        h(TooltipArrow),
      ),
    ),
  );
}

test("Tooltip starts closed, opens on focus, and exposes its description", async () => {
  const user = userEvent.setup();
  render(createTooltip());

  const trigger = screen.getByRole("button", { name: "More info" });
  assert.equal(screen.queryByRole("tooltip"), null);

  await user.tab();

  const tooltip = await screen.findByRole("tooltip");
  assert.equal(document.activeElement, trigger);
  assert.equal(trigger.getAttribute("aria-describedby"), tooltip.id);
  assert.ok(tooltip.querySelector("svg"));

  fireEvent.keyDown(document.body, { key: "Escape" });

  await waitFor(() => assert.equal(screen.queryByRole("tooltip"), null));
  assert.equal(document.activeElement, trigger);
});

test("Tooltip supports controlled and default open state", async () => {
  const onOpenChange = (open) => {
    assert.equal(open, true);
  };
  const controlled = render(
    createTooltip({ open: false, onOpenChange }),
  );
  const trigger = screen.getByRole("button", { name: "More info" });

  fireEvent.focus(trigger);
  assert.equal(screen.queryByRole("tooltip"), null);
  controlled.rerender(createTooltip({ open: true, onOpenChange }));
  assert.ok(screen.getByRole("tooltip"));

  cleanup();
  render(createTooltip({ defaultOpen: true }));
  assert.ok(screen.getByRole("tooltip"));
});

test("disabled trigger does not open a tooltip", async () => {
  const user = userEvent.setup();
  render(createTooltip({}, { disabled: true }));

  const trigger = screen.getByRole("button", { name: "More info" });
  assert.equal(trigger.disabled, true);
  await user.tab();
  assert.equal(document.activeElement, document.body);
  assert.equal(screen.queryByRole("tooltip"), null);
});

test("touch pointer movement does not open a tooltip", () => {
  render(createTooltip());

  fireEvent.pointerMove(screen.getByRole("button", { name: "More info" }), {
    pointerType: "touch",
  });

  assert.equal(screen.queryByRole("tooltip"), null);
});
