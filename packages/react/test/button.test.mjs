import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Button } from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Button renders a native button with semantic defaults", () => {
  const markup = render(createElement(Button, { children: "Button" }));

  assert.match(markup, /<button[^>]*data-slot="button"/);
  assert.match(markup, /data-variant="default"/);
  assert.match(markup, /data-size="md"/);
  assert.match(markup, /bg-glossy-primary/);
  assert.match(markup, /focus-visible:outline-glossy-focus/);
  assert.doesNotMatch(markup, /\srole=/);
  assert.doesNotMatch(markup, /\stabindex=/i);
});

test("Button variants use their static styles, including the shared glass material", () => {
  const variants = [
    ["default", "bg-glossy-primary"],
    ["glass", "glossy-glass"],
  ];

  for (const [variant, expectedClass] of variants) {
    const markup = render(createElement(Button, { variant }));
    assert.match(markup, new RegExp(`data-variant="${variant}"`));
    assert.match(markup, new RegExp(expectedClass));
  }
});

test("Button sizes select their static sizing classes", () => {
  const sizes = [
    ["sm", "min-h-8"],
    ["md", "min-h-glossy-control"],
    ["lg", "min-h-12"],
  ];

  for (const [size, expectedClass] of sizes) {
    const markup = render(createElement(Button, { size }));
    assert.match(markup, new RegExp(`data-size="${size}"`));
    assert.match(markup, new RegExp(expectedClass));
  }
});

test("Button forwards className and native button attributes", () => {
  const markup = render(
    createElement(Button, {
      className: "custom-button",
      disabled: true,
      id: "save-button",
      type: "submit",
    }),
  );

  assert.match(markup, /class="[^"]*custom-button/);
  assert.match(markup, /disabled=""/);
  assert.match(markup, /id="save-button"/);
  assert.match(markup, /type="submit"/);
});
