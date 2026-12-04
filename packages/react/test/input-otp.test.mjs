import assert from "node:assert/strict";
import test, { afterEach } from "node:test";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  pretendToBeVisual: true,
  url: "http://localhost",
});
if (!dom.window.PointerEvent) {
  Object.defineProperty(dom.window, "PointerEvent", {
    configurable: true,
    value: dom.window.MouseEvent,
  });
}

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
  "PointerEvent",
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
const { act, cleanup, fireEvent, render, screen, waitFor } = await import(
  "@testing-library/react"
);
const userEvent = (await import("@testing-library/user-event")).default;
const { InputOTP } = await import("../dist/index.js");

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

const inputOTP = (props = {}) => React.createElement(InputOTP, props);

test("InputOTP renders one accessible input and the configured visual slots", () => {
  render(
    inputOTP({
      "aria-describedby": "code-help",
      "aria-label": "Security code",
      length: 4,
      name: "code",
    }),
  );

  const input = screen.getByRole("textbox", { name: "Security code" });
  assert.equal(input.maxLength, 4);
  assert.equal(input.getAttribute("aria-describedby"), "code-help");
  assert.equal(input.getAttribute("autocomplete"), "one-time-code");
  assert.equal(input.getAttribute("inputmode"), "numeric");
  assert.equal(input.name, "code");
  assert.equal(
    document.querySelectorAll('[data-slot="input-otp-slot"]').length,
    4,
  );
});

test("uncontrolled InputOTP accepts values and notifies when complete", async () => {
  const user = userEvent.setup();
  const changes = [];
  const completions = [];
  render(
    inputOTP({
      "aria-label": "Verification code",
      length: 4,
      onComplete: (value) => completions.push(value),
      onValueChange: (value) => changes.push(value),
    }),
  );

  const input = screen.getByRole("textbox", { name: "Verification code" });
  await user.type(input, "1234");

  assert.equal(input.value, "1234");
  assert.deepEqual(changes, ["1", "12", "123", "1234"]);
  assert.deepEqual(completions, ["1234"]);
});

test("controlled InputOTP reports changes without taking ownership", async () => {
  const user = userEvent.setup();
  const changes = [];
  render(
    inputOTP({
      "aria-label": "Controlled code",
      length: 4,
      onValueChange: (value) => changes.push(value),
      value: "12",
    }),
  );

  const input = screen.getByRole("textbox", { name: "Controlled code" });
  await user.type(input, "3");

  assert.equal(input.value, "12");
  assert.deepEqual(changes, ["123"]);
});

test("allowedPattern filters typed and initial values", async () => {
  const user = userEvent.setup();
  render(
    inputOTP({
      "aria-label": "Digits",
      allowedPattern: "[0-9]*",
      defaultValue: "a1",
      length: 4,
    }),
  );

  const input = screen.getByRole("textbox", { name: "Digits" });
  assert.equal(input.value, "1");
  await user.type(input, "b2");
  assert.equal(input.value, "12");
});

test("pasting a complete code replaces the current value and completes", () => {
  const completions = [];
  render(
    inputOTP({
      "aria-label": "Paste code",
      defaultValue: "12",
      length: 4,
      onComplete: (value) => completions.push(value),
    }),
  );

  const input = screen.getByRole("textbox", { name: "Paste code" });
  input.setSelectionRange(1, 1);
  fireEvent.paste(input, {
    clipboardData: { getData: () => "3456" },
  });

  assert.equal(input.value, "3456");
  assert.deepEqual(completions, ["3456"]);
});

test("pasting a partial value replaces the current selection", () => {
  render(
    inputOTP({
      "aria-label": "Partial paste",
      defaultValue: "1234",
      length: 6,
    }),
  );

  const input = screen.getByRole("textbox", { name: "Partial paste" });
  input.setSelectionRange(1, 3);
  fireEvent.paste(input, {
    clipboardData: { getData: () => "98" },
  });

  assert.equal(input.value, "1984");
});

test("disabled and read-only InputOTP prevent editing", async () => {
  const user = userEvent.setup();
  const changes = [];
  const { rerender } = render(
    inputOTP({
      "aria-label": "Disabled code",
      disabled: true,
      length: 4,
      onValueChange: (value) => changes.push(value),
    }),
  );

  const disabledInput = screen.getByRole("textbox", { name: "Disabled code" });
  await user.type(disabledInput, "12");
  assert.equal(disabledInput.value, "");
  assert.equal(changes.length, 0);

  rerender(
    inputOTP({
      "aria-label": "Read-only code",
      length: 4,
      readOnly: true,
      value: "12",
    }),
  );
  const readOnlyInput = screen.getByRole("textbox", { name: "Read-only code" });
  await user.type(readOnlyInput, "3");
  assert.equal(readOnlyInput.value, "12");
});

test("masked slots remain hidden from assistive technology while the input value is readable", () => {
  render(
    inputOTP({
      "aria-label": "Private code",
      defaultValue: "12",
      length: 4,
      mask: true,
    }),
  );

  const input = screen.getByRole("textbox", { name: "Private code" });
  const slots = document.querySelector(".glossy-input-otp-slots");
  assert.equal(input.value, "12");
  assert.equal(slots.getAttribute("aria-hidden"), "true");
  assert.equal(slots.textContent, "••");
});

test("InputOTP composes native form attributes and supports visual grouping", () => {
  render(
    React.createElement(
      "form",
      null,
      inputOTP({
        "aria-invalid": true,
        "aria-label": "Form code",
        defaultValue: "123456",
        groupSize: 3,
        length: 6,
        name: "verification",
        required: true,
      }),
    ),
  );

  const input = screen.getByRole("textbox", { name: "Form code" });
  const formData = new FormData(input.form);
  assert.equal(input.required, true);
  assert.equal(input.getAttribute("aria-invalid"), "true");
  assert.equal(formData.get("verification"), "123456");
  assert.equal(
    document.querySelectorAll('[data-slot="input-otp-separator"]').length,
    1,
  );
  assert.equal(
    document.querySelector('[data-slot="input-otp"]').getAttribute("data-invalid"),
    "true",
  );
});

test("RTL direction is forwarded to the input and slot root", () => {
  render(
    inputOTP({
      "aria-label": "RTL code",
      dir: "rtl",
      length: 4,
    }),
  );

  assert.equal(
    screen.getByRole("textbox", { name: "RTL code" }).getAttribute("dir"),
    "rtl",
  );
  assert.equal(
    document.querySelector('[data-slot="input-otp"]').getAttribute("dir"),
    "rtl",
  );
});

test("rapid typing stops at the configured length and boundaries", async () => {
  const user = userEvent.setup();
  const changes = [];
  render(
    inputOTP({
      "aria-label": "Short code",
      length: 2,
      onValueChange: (value) => changes.push(value),
    }),
  );

  const input = screen.getByRole("textbox", { name: "Short code" });
  await user.type(input, "123456");
  assert.equal(input.value, "12");
  assert.deepEqual(changes, ["1", "12"]);
});

test("native keyboard editing deletes the character at the caret", async () => {
  const user = userEvent.setup();
  render(
    inputOTP({
      "aria-label": "Editable code",
      defaultValue: "123",
      length: 4,
    }),
  );

  const input = screen.getByRole("textbox", { name: "Editable code" });
  act(() => {
    input.focus();
    input.setSelectionRange(3, 3);
  });
  await user.keyboard("{Backspace}");
  assert.equal(input.value, "12");
});

test("RTL pointer positions map to the corresponding logical slot", () => {
  render(
    inputOTP({
      "aria-label": "RTL pointer code",
      dir: "rtl",
      length: 4,
    }),
  );

  const root = document.querySelector('[data-slot="input-otp"]');
  const input = screen.getByRole("textbox", { name: "RTL pointer code" });
  root.getBoundingClientRect = () => ({
    bottom: 40,
    height: 40,
    left: 0,
    right: 100,
    top: 0,
    width: 100,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });

  act(() => {
    fireEvent.pointerDown(input, { clientX: 75, clientY: 20 });
  });
  assert.equal(
    document.querySelectorAll('[data-slot="input-otp-slot"]')[1].getAttribute(
      "data-active",
    ),
    "true",
  );
});

test("uncontrolled InputOTP returns to its initial value on form reset", async () => {
  const user = userEvent.setup();
  render(
    React.createElement(
      "form",
      null,
      inputOTP({
        "aria-label": "Reset code",
        defaultValue: "12",
        length: 4,
        name: "code",
      }),
    ),
  );

  const input = screen.getByRole("textbox", { name: "Reset code" });
  await user.type(input, "3");
  assert.equal(input.value, "123");

  await act(async () => {
    fireEvent.reset(input.form);
    await Promise.resolve();
  });
  await waitFor(() => assert.equal(input.value, "12"));
});

test("invalid length configuration reports a clear error", () => {
  assert.throws(
    () => render(inputOTP({ length: 0 })),
    /InputOTP length must be a positive integer/,
  );
});
