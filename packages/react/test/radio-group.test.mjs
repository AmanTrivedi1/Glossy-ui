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
  "HTMLInputElement",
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
const { RadioGroup, RadioGroupItem } = await import("../dist/index.js");

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

const radioItem = (value, label, props = {}) =>
  React.createElement(RadioGroupItem, {
    "aria-label": label,
    value,
    ...props,
  });

test("RadioGroup exposes one checked radio with accessible group semantics", () => {
  render(
    React.createElement(
      RadioGroup,
      { "aria-label": "Delivery speed", defaultValue: "standard" },
      radioItem("standard", "Standard"),
      radioItem("express", "Express"),
    ),
  );

  const group = screen.getByRole("radiogroup", { name: "Delivery speed" });
  const standard = screen.getByRole("radio", { name: "Standard" });
  const express = screen.getByRole("radio", { name: "Express" });

  assert.equal(group.getAttribute("data-slot"), "radio-group");
  assert.equal(standard.getAttribute("data-slot"), "radio-group-item");
  assert.equal(standard.getAttribute("aria-checked"), "true");
  assert.equal(express.getAttribute("aria-checked"), "false");
});

test("uncontrolled RadioGroup changes selection and submits its value", async () => {
  const user = userEvent.setup();
  render(
    React.createElement(
      "form",
      { "aria-label": "Delivery form" },
      React.createElement(
        RadioGroup,
        { "aria-label": "Delivery speed", defaultValue: "standard", name: "delivery" },
        radioItem("standard", "Standard"),
        radioItem("express", "Express"),
      ),
    ),
  );

  const express = screen.getByRole("radio", { name: "Express" });
  await user.click(express);

  assert.equal(express.getAttribute("aria-checked"), "true");
  assert.equal(
    new FormData(screen.getByRole("form", { name: "Delivery form" })).get(
      "delivery",
    ),
    "express",
  );
});

test("controlled RadioGroup reports changes without taking ownership", async () => {
  const user = userEvent.setup();
  const changes = [];
  render(
    React.createElement(
      RadioGroup,
      {
        "aria-label": "Notification method",
        onValueChange: (value) => changes.push(value),
        value: "email",
      },
      radioItem("email", "Email"),
      radioItem("sms", "Text message"),
    ),
  );

  const email = screen.getByRole("radio", { name: "Email" });
  const sms = screen.getByRole("radio", { name: "Text message" });
  await user.click(sms);

  assert.deepEqual(changes, ["sms"]);
  assert.equal(email.getAttribute("aria-checked"), "true");
  assert.equal(sms.getAttribute("aria-checked"), "false");
});

test("arrow keys move focus within RadioGroup", async () => {
  const user = userEvent.setup();
  render(
    React.createElement(
      RadioGroup,
      {
        "aria-label": "Plan",
        defaultValue: "basic",
        orientation: "vertical",
      },
      radioItem("basic", "Basic"),
      radioItem("pro", "Pro"),
    ),
  );

  const basic = screen.getByRole("radio", { name: "Basic" });
  const pro = screen.getByRole("radio", { name: "Pro" });
  await user.click(basic);
  await user.keyboard("{ArrowDown}");

  assert.equal(document.activeElement, pro);
});

test("disabled RadioGroup prevents selection changes", async () => {
  const user = userEvent.setup();
  const changes = [];
  render(
    React.createElement(
      RadioGroup,
      {
        "aria-label": "Unavailable plans",
        defaultValue: "basic",
        disabled: true,
        onValueChange: (value) => changes.push(value),
      },
      radioItem("basic", "Basic"),
      radioItem("pro", "Pro"),
    ),
  );

  const pro = screen.getByRole("radio", { name: "Pro" });
  await user.click(pro);

  assert.equal(pro.disabled, true);
  assert.deepEqual(changes, []);
});
