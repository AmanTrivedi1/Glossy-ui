import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Textarea } from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Textarea renders a native resizable control with shared field styling", () => {
  const markup = render(h(Textarea));

  assert.match(markup, /^<textarea/);
  assert.match(markup, /data-slot="textarea"/);
  assert.match(markup, /min-h-24/);
  assert.match(markup, /resize-y/);
  assert.match(markup, /bg-glossy-surface/);
  assert.match(markup, /focus-visible:outline-glossy-focus/);
});

test("Textarea forwards native form, validation, accessibility, and class props", () => {
  const markup = render(
    h(Textarea, {
      "aria-describedby": "message-help",
      "aria-invalid": true,
      className: "min-h-40 custom-textarea",
      defaultValue: "A draft",
      disabled: true,
      id: "message",
      maxLength: 500,
      name: "message",
      placeholder: "Write a message",
      readOnly: true,
      required: true,
      rows: 5,
    }),
  );

  assert.match(markup, /aria-describedby="message-help"/);
  assert.match(markup, /aria-invalid="true"/);
  assert.match(markup, /class="[^"]*min-h-40 custom-textarea/);
  assert.match(markup, /disabled=""/);
  assert.match(markup, /id="message"/);
  assert.match(markup, /maxLength="500"/);
  assert.match(markup, /name="message"/);
  assert.match(markup, /placeholder="Write a message"/);
  assert.match(markup, /readOnly=""/);
  assert.match(markup, /required=""/);
  assert.match(markup, /rows="5"/);
  assert.match(markup, /<textarea[^>]*>A draft<\/textarea>/);
});
