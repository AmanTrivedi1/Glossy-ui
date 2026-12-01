import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Separator } from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Separator defaults to a decorative horizontal divider", () => {
  const markup = render(createElement(Separator));

  assert.match(markup, /data-slot="separator"/);
  assert.match(markup, /data-orientation="horizontal"/);
  assert.match(markup, /role="none"/);
  assert.match(markup, /aria-hidden="true"/);
  assert.doesNotMatch(markup, /aria-orientation=/);
  assert.match(markup, /h-px w-full shrink-0/);
  assert.match(markup, /bg-glossy-border/);
});

test("semantic vertical separators expose their orientation", () => {
  const markup = render(
    createElement(Separator, {
      "aria-label": "Between navigation groups",
      decorative: false,
      orientation: "vertical",
    }),
  );

  assert.match(markup, /role="separator"/);
  assert.match(markup, /aria-orientation="vertical"/);
  assert.match(markup, /aria-label="Between navigation groups"/);
  assert.match(markup, /data-orientation="vertical"/);
  assert.match(markup, /h-full w-px shrink-0 self-stretch/);
  assert.doesNotMatch(markup, /aria-hidden=/);
});

test("Separator forwards native div attributes and className", () => {
  const markup = render(
    createElement(Separator, {
      className: "custom-separator",
      "data-testid": "separator",
      id: "section-divider",
      title: "Section divider",
    }),
  );

  assert.match(markup, /class="[^"]*custom-separator/);
  assert.match(markup, /data-testid="separator"/);
  assert.match(markup, /id="section-divider"/);
  assert.match(markup, /title="Section divider"/);
});
