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
Object.defineProperty(globalThis, "FormData", {
  configurable: true,
  value: dom.window.FormData,
});
globalThis.ResizeObserver = class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
};
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { cleanup, render, screen } = await import("@testing-library/react");
const userEvent = (await import("@testing-library/user-event")).default;
const { Checkbox, FieldLabel } = await import("../dist/index.js");

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

const checkboxControl = (props = {}) => React.createElement(Checkbox, props);

test("Checkbox exposes accessible unchecked and indeterminate states", () => {
  render(
    React.createElement(
      React.Fragment,
      null,
      checkboxControl({ "aria-label": "Accept terms" }),
      checkboxControl({
        "aria-label": "Select all",
        checked: "indeterminate",
      }),
      checkboxControl({
        "aria-label": "Already selected",
        defaultChecked: true,
      }),
    ),
  );

  const unchecked = screen.getByRole("checkbox", { name: "Accept terms" });
  const indeterminate = screen.getByRole("checkbox", { name: "Select all" });
  const checked = screen.getByRole("checkbox", { name: "Already selected" });

  assert.equal(unchecked.getAttribute("aria-checked"), "false");
  assert.equal(unchecked.getAttribute("data-slot"), "checkbox");
  assert.equal(indeterminate.getAttribute("aria-checked"), "mixed");
  assert.equal(indeterminate.getAttribute("data-state"), "indeterminate");
  assert.equal(checked.getAttribute("aria-checked"), "true");
});

test("uncontrolled Checkbox toggles and reports the new checked state", async () => {
  const user = userEvent.setup();
  const changes = [];
  render(
    checkboxControl({
      "aria-label": "Email updates",
      onCheckedChange: (checked) => changes.push(checked),
    }),
  );

  const checkbox = screen.getByRole("checkbox", { name: "Email updates" });
  await user.click(checkbox);
  await user.click(checkbox);

  assert.deepEqual(changes, [true, false]);
  assert.equal(checkbox.getAttribute("aria-checked"), "false");
});

test("controlled Checkbox reports changes without taking ownership", async () => {
  const user = userEvent.setup();
  const changes = [];
  render(
    checkboxControl({
      "aria-label": "Controlled choice",
      checked: false,
      onCheckedChange: (checked) => changes.push(checked),
    }),
  );

  const checkbox = screen.getByRole("checkbox", { name: "Controlled choice" });
  await user.click(checkbox);

  assert.deepEqual(changes, [true]);
  assert.equal(checkbox.getAttribute("aria-checked"), "false");
});

test("associated FieldLabel names and activates Checkbox", async () => {
  const user = userEvent.setup();
  render(
    React.createElement(
      React.Fragment,
      null,
      React.createElement(FieldLabel, { htmlFor: "policy" }, "Accept policy"),
      checkboxControl({ id: "policy" }),
    ),
  );

  const checkbox = screen.getByRole("checkbox", { name: "Accept policy" });
  await user.click(screen.getByText("Accept policy"));
  assert.equal(checkbox.getAttribute("aria-checked"), "true");
});

test("disabled Checkbox cannot be activated", async () => {
  const user = userEvent.setup();
  const changes = [];
  render(
    checkboxControl({
      "aria-label": "Unavailable",
      disabled: true,
      onCheckedChange: (checked) => changes.push(checked),
    }),
  );

  const checkbox = screen.getByRole("checkbox", { name: "Unavailable" });
  await user.click(checkbox);
  await user.keyboard(" ");

  assert.equal(checkbox.disabled, true);
  assert.equal(checkbox.getAttribute("aria-checked"), "false");
  assert.deepEqual(changes, []);
});

test("Checkbox supports invalid state, descriptions, refs, and custom classes", () => {
  const ref = React.createRef();
  render(
    checkboxControl({
      "aria-describedby": "policy-error",
      "aria-invalid": true,
      "aria-label": "Accept policy",
      className: "custom-checkbox",
      ref,
    }),
  );

  const checkbox = screen.getByRole("checkbox", { name: "Accept policy" });
  assert.equal(checkbox.getAttribute("aria-invalid"), "true");
  assert.equal(checkbox.getAttribute("aria-describedby"), "policy-error");
  assert.match(checkbox.className, /custom-checkbox/);
  assert.equal(ref.current, checkbox);
});

test("focused Checkbox toggles with Space and keeps focus", async () => {
  const user = userEvent.setup();
  render(checkboxControl({ "aria-label": "Keyboard choice" }));

  const checkbox = screen.getByRole("checkbox", { name: "Keyboard choice" });
  checkbox.focus();
  await user.keyboard(" ");

  assert.equal(checkbox.getAttribute("aria-checked"), "true");
  assert.equal(document.activeElement, checkbox);
});

test("checked Checkbox preserves native form name and value behavior", () => {
  render(
    React.createElement(
      "form",
      null,
      checkboxControl({
        checked: true,
        name: "terms",
        value: "accepted",
      }),
      checkboxControl({
        checked: false,
        name: "updates",
        value: "enabled",
      }),
    ),
  );

  const form = document.querySelector("form");
  assert.deepEqual(
    [...new FormData(form).entries()],
    [["terms", "accepted"]],
  );
});
