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
  "DocumentFragment",
  "HTMLFormElement",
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
Object.assign(dom.window.HTMLElement.prototype, {
  hasPointerCapture: () => false,
  releasePointerCapture: () => {},
  scrollIntoView: () => {},
  setPointerCapture: () => {},
});
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { cleanup, render, screen } = await import("@testing-library/react");
const userEvent = (await import("@testing-library/user-event")).default;
const {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} = await import("../dist/index.js");

const h = React.createElement;

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

function createSelect(rootProps = {}, triggerProps = {}) {
  return h(
    Select,
    rootProps,
    h(
      SelectTrigger,
      { type: "button", ...triggerProps },
      h(SelectValue, { placeholder: "Choose a fruit" }),
    ),
    h(
      SelectContent,
      null,
      h(
        SelectGroup,
        null,
        h(SelectLabel, null, "Fruit"),
        h(SelectItem, { value: "apple" }, "Apple"),
        h(SelectItem, { value: "banana" }, "Banana"),
        h(SelectItem, { disabled: true, value: "blueberry" }, "Blueberry"),
        h(SelectItem, { value: "pear" }, "Pear"),
      ),
    ),
  );
}

test("Select opens a listbox and updates its uncontrolled value", async () => {
  const user = userEvent.setup();
  render(createSelect());

  const trigger = screen.getByRole("combobox");
  assert.equal(trigger.textContent, "Choose a fruit");
  assert.equal(trigger.getAttribute("aria-expanded"), "false");

  await user.click(trigger);
  assert.ok(screen.getByRole("listbox"));
  screen.getByRole("group", { name: "Fruit" });
  screen.getByRole("option", { name: "Apple" });
  assert.equal(trigger.getAttribute("aria-expanded"), "true");

  await user.click(screen.getByRole("option", { name: "Banana" }));
  assert.equal(trigger.textContent, "Banana");
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
});

test("Select supports keyboard selection and restores focus on Escape", async () => {
  const user = userEvent.setup();
  render(createSelect());

  const trigger = screen.getByRole("combobox");
  await user.click(trigger);
  await user.keyboard("{Escape}");
  assert.equal(screen.queryByRole("listbox"), null);
  assert.equal(document.activeElement, trigger);

  await user.keyboard("{ArrowDown}");
  assert.ok(screen.getByRole("listbox"));
  await user.keyboard("{End}");
  await user.keyboard("{Enter}");
  assert.equal(trigger.textContent, "Pear");
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
});

test("Select supports controlled values and native form submission", async () => {
  const user = userEvent.setup();
  const requestedValues = [];

  render(
    h(
      "form",
      null,
      createSelect(
        {
          name: "fruit",
          onValueChange: (value) => requestedValues.push(value),
          value: "apple",
        },
        { "aria-label": "Choose a fruit" },
      ),
    ),
  );

  const trigger = screen.getByRole("combobox", { name: "Choose a fruit" });
  await user.click(trigger);
  await user.click(screen.getByRole("option", { name: "Banana" }));

  assert.deepEqual(requestedValues, ["banana"]);
  assert.equal(trigger.textContent, "Apple");
  assert.equal(new dom.window.FormData(document.querySelector("form")).get("fruit"), "apple");
});

test("Select forwards disabled, invalid, and direction attributes", async () => {
  const user = userEvent.setup();
  const { rerender } = render(
    createSelect(
      { dir: "rtl", disabled: true },
      { "aria-invalid": "true", id: "fruit-select" },
    ),
  );

  const disabledTrigger = screen.getByRole("combobox");
  assert.equal(disabledTrigger.disabled, true);
  assert.equal(disabledTrigger.getAttribute("aria-invalid"), "true");
  assert.equal(disabledTrigger.getAttribute("id"), "fruit-select");

  rerender(createSelect({ dir: "rtl" }, { "aria-label": "Choose a fruit" }));
  const trigger = screen.getByRole("combobox", { name: "Choose a fruit" });
  await user.click(trigger);

  const unavailable = screen.getByRole("option", { name: "Blueberry" });
  assert.equal(unavailable.getAttribute("aria-disabled"), "true");
  await user.click(unavailable);
  assert.equal(trigger.textContent, "Choose a fruit");
  assert.equal(trigger.getAttribute("dir"), "rtl");
});
