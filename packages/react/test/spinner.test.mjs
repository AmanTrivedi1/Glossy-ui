import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Spinner } from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Spinner exposes a labeled status SVG with a reduced-motion-safe animation", () => {
  const markup = render(h(Spinner));

  assert.match(markup, /^<svg/);
  assert.match(markup, /role="status"/);
  assert.match(markup, /aria-label="Loading"/);
  assert.match(markup, /data-slot="spinner"/);
  assert.match(markup, /viewBox="0 0 24 24"/);
  assert.match(markup, /animate-spin/);
  assert.match(markup, /motion-reduce:animate-none/);
  assert.match(markup, /<circle/);
  assert.match(markup, /<path/);
});

test("Spinner forwards SVG attributes and allows accessible customization", () => {
  const markup = render(
    h(Spinner, {
      "aria-label": "Checking availability",
      className: "size-6 text-glossy-primary",
      "data-state": "checking",
      role: "img",
      title: "Checking",
    }),
  );

  assert.match(markup, /aria-label="Checking availability"/);
  assert.match(markup, /class="[^"]*size-6 text-glossy-primary/);
  assert.match(markup, /data-state="checking"/);
  assert.match(markup, /role="img"/);
  assert.match(markup, /title="Checking"/);
});
