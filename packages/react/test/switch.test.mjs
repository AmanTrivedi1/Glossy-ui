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
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { cleanup, render, screen } = await import("@testing-library/react");
const userEvent = (await import("@testing-library/user-event")).default;
const { FieldLabel, Switch } = await import("../dist/index.js");

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

const switchControl = (props = {}) => React.createElement(Switch, props);

test("Switch defaults to an accessible unchecked native checkbox", () => {
  render(switchControl({ "aria-label": "Airplane mode" }));

  const control = screen.getByRole("switch", { name: "Airplane mode" });
  assert.equal(control.checked, false);
  assert.equal(control.type, "checkbox");
  assert.equal(control.getAttribute("data-slot"), "switch");
});

test("Switch supports an initially checked uncontrolled state", () => {
  render(switchControl({ "aria-label": "Wi-Fi", defaultChecked: true }));

  assert.equal(screen.getByRole("switch", { name: "Wi-Fi" }).checked, true);
});

test("uncontrolled Switch updates its state and reports the new boolean", async () => {
  const user = userEvent.setup();
  const changes = [];
  render(
    switchControl({
      "aria-label": "Bluetooth",
      onCheckedChange: (checked) => changes.push(checked),
    }),
  );

  const control = screen.getByRole("switch", { name: "Bluetooth" });
  await user.click(control);
  await user.click(control);

  assert.deepEqual(changes, [true, false]);
  assert.equal(control.checked, false);
});

test("controlled Switch reports changes without taking ownership of its state", async () => {
  const user = userEvent.setup();
  const changes = [];
  render(
    switchControl({
      "aria-label": "Controlled setting",
      checked: false,
      onCheckedChange: (checked) => changes.push(checked),
    }),
  );

  const control = screen.getByRole("switch", { name: "Controlled setting" });
  await user.click(control);

  assert.deepEqual(changes, [true]);
  assert.equal(control.checked, false);
});

test("Switch supports compact and default sizes and forwards class names", () => {
  render(
    React.createElement(
      React.Fragment,
      null,
      switchControl({ "aria-label": "Compact", className: "custom", size: "sm" }),
      switchControl({ "aria-label": "Default" }),
    ),
  );

  const compact = screen.getByRole("switch", { name: "Compact" });
  const standard = screen.getByRole("switch", { name: "Default" });
  assert.equal(compact.parentElement.dataset.size, "sm");
  assert.match(compact.parentElement.className, /custom/);
  assert.equal(standard.parentElement.dataset.size, "md");
});

test("disabled Switch cannot be activated by pointer or keyboard", async () => {
  const user = userEvent.setup();
  const changes = [];
  render(
    switchControl({
      "aria-label": "Unavailable",
      disabled: true,
      onCheckedChange: (checked) => changes.push(checked),
    }),
  );

  const control = screen.getByRole("switch", { name: "Unavailable" });
  await user.click(control);
  await user.keyboard(" ");

  assert.equal(control.disabled, true);
  assert.equal(control.checked, false);
  assert.deepEqual(changes, []);
});

test("Switch exposes invalid and descriptive accessibility attributes", () => {
  render(
    switchControl({
      "aria-describedby": "policy-error",
      "aria-invalid": true,
      "aria-label": "Accept policy",
    }),
  );

  const control = screen.getByRole("switch", { name: "Accept policy" });
  assert.equal(control.getAttribute("aria-invalid"), "true");
  assert.equal(control.getAttribute("aria-describedby"), "policy-error");
  assert.equal(
    control.nextElementSibling.getAttribute("data-slot"),
    "switch-track",
  );
});

test("associated FieldLabel activates the Switch", async () => {
  const user = userEvent.setup();
  render(
    React.createElement(
      React.Fragment,
      null,
      React.createElement(FieldLabel, { htmlFor: "daily-digest" }, "Daily digest"),
      switchControl({ id: "daily-digest" }),
    ),
  );

  const control = screen.getByRole("switch", { name: "Daily digest" });
  await user.click(screen.getByText("Daily digest"));
  assert.equal(control.checked, true);
});

test("focused Switch toggles with Space and restores focus visibility", async () => {
  const user = userEvent.setup();
  render(switchControl({ "aria-label": "Focus target" }));

  const control = screen.getByRole("switch", { name: "Focus target" });
  control.focus();
  await user.keyboard(" ");
  assert.equal(control.checked, true);
  assert.equal(document.activeElement, control);
});

test("Switch direction is inherited by the visual root and input", () => {
  render(switchControl({ "aria-label": "RTL setting", dir: "rtl" }));

  const control = screen.getByRole("switch", { name: "RTL setting" });
  assert.equal(control.dir, "rtl");
  assert.equal(control.parentElement.dir, "rtl");
});

test("rapid repeated interactions report every resulting state", async () => {
  const user = userEvent.setup();
  const changes = [];
  render(
    switchControl({
      "aria-label": "Rapid setting",
      onCheckedChange: (checked) => changes.push(checked),
    }),
  );

  const control = screen.getByRole("switch", { name: "Rapid setting" });
  await user.click(control);
  await user.click(control);
  await user.click(control);

  assert.deepEqual(changes, [true, false, true]);
  assert.equal(control.checked, true);
});

test("checked Switch preserves native name and value form submission", () => {
  render(
    React.createElement(
      "form",
      null,
      switchControl({
        checked: true,
        name: "updates",
        value: "enabled",
      }),
      switchControl({
        checked: false,
        name: "marketing",
        value: "enabled",
      }),
    ),
  );

  const form = document.querySelector("form");
  assert.deepEqual(
    [...new FormData(form).entries()],
    [["updates", "enabled"]],
  );
});
