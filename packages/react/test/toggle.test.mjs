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
  "HTMLButtonElement",
  "HTMLDivElement",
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
const { cleanup, render, screen } = await import("@testing-library/react");
const userEvent = (await import("@testing-library/user-event")).default;
const { Toggle, ToggleGroup, ToggleGroupItem } = await import("../dist/index.js");

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

const groupItem = (value, label, props = {}) =>
  React.createElement(
    ToggleGroupItem,
    { "aria-label": label, value, ...props },
    label,
  );

test("Toggle exposes pressed state and supports toggling", async () => {
  const user = userEvent.setup();
  const changes = [];

  render(
    React.createElement(
      Toggle,
      {
        "aria-label": "Favorite",
        defaultPressed: false,
        onPressedChange: (pressed) => changes.push(pressed),
        variant: "outline",
      },
      "Favorite",
    ),
  );

  const toggle = screen.getByRole("button", { name: "Favorite" });
  assert.equal(toggle.getAttribute("aria-pressed"), "false");
  assert.equal(toggle.getAttribute("data-variant"), "outline");

  await user.click(toggle);

  assert.equal(toggle.getAttribute("aria-pressed"), "true");
  assert.deepEqual(changes, [true]);
});

test("controlled Toggle reports changes without taking ownership", async () => {
  const user = userEvent.setup();
  const changes = [];

  render(
    React.createElement(Toggle, {
      "aria-label": "Bold",
      onPressedChange: (pressed) => changes.push(pressed),
      pressed: false,
    }),
  );

  const toggle = screen.getByRole("button", { name: "Bold" });
  await user.click(toggle);

  assert.deepEqual(changes, [true]);
  assert.equal(toggle.getAttribute("aria-pressed"), "false");
});

test("single ToggleGroup selects one item and reports its value", async () => {
  const user = userEvent.setup();
  const changes = [];

  render(
    React.createElement(
      ToggleGroup,
      {
        "aria-label": "Text alignment",
        defaultValue: "left",
        onValueChange: (value) => changes.push(value),
        type: "single",
      },
      groupItem("left", "Left"),
      groupItem("center", "Center"),
    ),
  );

  const group = screen.getByRole("radiogroup", { name: "Text alignment" });
  const left = screen.getByRole("radio", { name: "Left" });
  const center = screen.getByRole("radio", { name: "Center" });

  assert.equal(group.getAttribute("data-slot"), "toggle-group");
  assert.equal(left.getAttribute("aria-checked"), "true");
  await user.click(center);

  assert.equal(left.getAttribute("aria-checked"), "false");
  assert.equal(center.getAttribute("aria-checked"), "true");
  assert.deepEqual(changes, ["center"]);
});

test("multiple ToggleGroup supports multiple selected values", async () => {
  const user = userEvent.setup();

  render(
    React.createElement(
      ToggleGroup,
      {
        "aria-label": "Text styles",
        defaultValue: ["bold"],
        type: "multiple",
      },
      groupItem("bold", "Bold"),
      groupItem("italic", "Italic"),
    ),
  );

  const bold = screen.getByRole("button", { name: "Bold" });
  const italic = screen.getByRole("button", { name: "Italic" });
  await user.click(italic);

  assert.equal(bold.getAttribute("aria-pressed"), "true");
  assert.equal(italic.getAttribute("aria-pressed"), "true");
  await user.click(bold);
  assert.equal(bold.getAttribute("aria-pressed"), "false");
});

test("controlled multiple ToggleGroup reports changes without taking ownership", async () => {
  const user = userEvent.setup();
  const changes = [];

  render(
    React.createElement(
      ToggleGroup,
      {
        "aria-label": "Controlled text styles",
        onValueChange: (value) => changes.push(value),
        type: "multiple",
        value: ["bold"],
      },
      groupItem("bold", "Bold"),
      groupItem("italic", "Italic"),
    ),
  );

  const bold = screen.getByRole("button", { name: "Bold" });
  const italic = screen.getByRole("button", { name: "Italic" });
  await user.click(italic);

  assert.deepEqual(changes, [["bold", "italic"]]);
  assert.equal(bold.getAttribute("aria-pressed"), "true");
  assert.equal(italic.getAttribute("aria-pressed"), "false");
});

test("disabled ToggleGroup prevents all item changes", async () => {
  const user = userEvent.setup();
  const changes = [];

  render(
    React.createElement(
      ToggleGroup,
      {
        "aria-label": "Unavailable styles",
        disabled: true,
        onValueChange: (value) => changes.push(value),
        type: "multiple",
      },
      groupItem("bold", "Bold"),
      groupItem("italic", "Italic"),
    ),
  );

  const bold = screen.getByRole("button", { name: "Bold" });
  const italic = screen.getByRole("button", { name: "Italic" });
  await user.click(bold);
  await user.click(italic);

  assert.equal(bold.disabled, true);
  assert.equal(italic.disabled, true);
  assert.deepEqual(changes, []);
});

test("ToggleGroup supports roving keyboard focus, disabled items, and RTL", async () => {
  const user = userEvent.setup();

  render(
    React.createElement(
      ToggleGroup,
      {
        "aria-label": "RTL tools",
        defaultValue: "first",
        dir: "rtl",
        type: "single",
      },
      groupItem("first", "First"),
      groupItem("disabled", "Disabled", { disabled: true }),
      groupItem("last", "Last"),
    ),
  );

  const first = screen.getByRole("radio", { name: "First" });
  const disabled = screen.getByRole("radio", { name: "Disabled" });
  const last = screen.getByRole("radio", { name: "Last" });
  assert.equal(disabled.disabled, true);

  await user.click(first);
  await user.keyboard("{ArrowLeft}");

  assert.equal(document.activeElement, last);
  assert.equal(last.getAttribute("aria-checked"), "false");
  await user.click(last);
  assert.equal(last.getAttribute("aria-checked"), "true");
});
