import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Input } from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Input defaults to a full-width text field with the medium size", () => {
  const markup = render(createElement(Input));

  assert.match(markup, /type="text"/);
  assert.match(markup, /data-slot="input"/);
  assert.match(markup, /data-size="md"/);
  assert.match(markup, /data-variant="default"/);
  assert.match(markup, /w-full/);
  assert.match(markup, /bg-glossy-surface/);
  assert.match(markup, /hover:border-glossy-focus\/70/);
  assert.match(markup, /focus-visible:outline-glossy-focus/);
});

test("Input supports visual sizes without losing native numeric size", () => {
  const smallMarkup = render(createElement(Input, { size: "sm" }));
  const largeMarkup = render(createElement(Input, { size: "lg" }));
  const nativeMarkup = render(createElement(Input, { size: 32 }));

  assert.match(smallMarkup, /data-size="sm"/);
  assert.match(smallMarkup, /min-h-8/);
  assert.match(largeMarkup, /data-size="lg"/);
  assert.match(largeMarkup, /min-h-12/);
  assert.match(nativeMarkup, /size="32"/);
  assert.match(nativeMarkup, /data-size="md"/);
  assert.match(nativeMarkup, /w-auto/);
  assert.doesNotMatch(nativeMarkup, /\ssize="md"/);
});

test("Input uses the shared glass material", () => {
  const markup = render(createElement(Input, { variant: "glass" }));

  assert.match(markup, /class="[^"]*glossy-glass/);
  assert.match(markup, /data-variant="glass"/);
  assert.doesNotMatch(markup, /bg-glossy-surface/);
});

test("Input forwards native form, validation, accessibility and event props", () => {
  const markup = render(
    createElement(Input, {
      "aria-describedby": "email-help",
      "aria-invalid": true,
      accept: "image/png",
      autoComplete: "email",
      className: "custom-input",
      disabled: true,
      id: "email",
      inputMode: "email",
      maxLength: 80,
      minLength: 5,
      name: "email",
      onBlur: () => {},
      onChange: () => {},
      onFocus: () => {},
      onKeyDown: () => {},
      onKeyUp: () => {},
      pattern: ".+@.+",
      placeholder: "name@example.com",
      readOnly: true,
      required: true,
      title: "Work email",
      value: "person@example.com",
    }),
  );

  assert.match(markup, /aria-describedby="email-help"/);
  assert.match(markup, /aria-invalid="true"/);
  assert.match(markup, /accept="image\/png"/);
  assert.match(markup, /autoComplete="email"/);
  assert.match(markup, /class="[^"]*custom-input/);
  assert.match(markup, /disabled=""/);
  assert.match(markup, /id="email"/);
  assert.match(markup, /inputMode="email"/);
  assert.match(markup, /maxLength="80"/);
  assert.match(markup, /minLength="5"/);
  assert.match(markup, /name="email"/);
  assert.match(markup, /pattern="\.\+@\.\+"/);
  assert.match(markup, /placeholder="name@example\.com"/);
  assert.match(markup, /readOnly=""/);
  assert.match(markup, /required=""/);
  assert.match(markup, /title="Work email"/);
  assert.match(markup, /value="person@example\.com"/);
  assert.match(markup, /aria-invalid:border-2/);
});

test("Input preserves native input types and their browser-managed controls", () => {
  for (const type of [
    "email",
    "password",
    "number",
    "search",
    "tel",
    "url",
    "date",
    "time",
    "datetime-local",
    "month",
    "week",
  ]) {
    const markup = render(createElement(Input, { type }));
    assert.match(markup, new RegExp(`type="${type}"`));
    assert.match(markup, /w-full/);
  }

  const fileMarkup = render(
    createElement(Input, {
      accept: "image/*",
      multiple: true,
      type: "file",
    }),
  );
  assert.match(fileMarkup, /type="file"/);
  assert.match(fileMarkup, /accept="image\/\*"/);
  assert.match(fileMarkup, /multiple=""/);
  assert.match(fileMarkup, /file:rounded-glossy-full/);

  const checkboxMarkup = render(createElement(Input, { type: "checkbox" }));
  assert.match(checkboxMarkup, /type="checkbox"/);
  assert.match(checkboxMarkup, /accent-glossy-primary/);
  assert.doesNotMatch(checkboxMarkup, /rounded-glossy-control/);

  for (const type of [
    "radio",
    "range",
    "color",
    "submit",
    "reset",
    "button",
    "image",
  ]) {
    const markup = render(createElement(Input, { type }));
    assert.match(markup, new RegExp(`type="${type}"`));
    assert.doesNotMatch(markup, /rounded-glossy-control/);
  }

  const hiddenMarkup = render(createElement(Input, { type: "hidden" }));
  assert.match(hiddenMarkup, /type="hidden"/);
  assert.doesNotMatch(hiddenMarkup, /w-full/);
});

test("Input supports default values, required, min/max and numeric validation props", () => {
  const markup = render(
    createElement(Input, {
      defaultValue: "3",
      max: 10,
      min: 1,
      name: "quantity",
      required: true,
      step: 1,
      type: "number",
    }),
  );

  assert.match(markup, /type="number"/);
  assert.match(markup, /name="quantity"/);
  assert.match(markup, /value="3"/);
  assert.match(markup, /min="1"/);
  assert.match(markup, /max="10"/);
  assert.match(markup, /step="1"/);
  assert.match(markup, /required=""/);
});
