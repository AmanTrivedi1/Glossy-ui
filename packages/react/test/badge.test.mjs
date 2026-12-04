import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Badge } from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Badge renders its default variant as a native span", () => {
  const markup = render(h(Badge, { id: "new-status" }, "New"));

  assert.match(markup, /^<span/);
  assert.match(markup, /data-slot="badge"/);
  assert.match(markup, /data-variant="default"/);
  assert.match(markup, /id="new-status"/);
  assert.match(markup, /border-glossy-primary\/20/);
  assert.match(markup, />New<\/span>$/);
});

test("Badge supports every documented variant", () => {
  const variants = [
    "default",
    "secondary",
    "destructive",
    "outline",
    "ghost",
    "link",
  ];

  for (const variant of variants) {
    const markup = render(h(Badge, { variant }, variant));

    assert.match(markup, new RegExp(`data-variant="${variant}"`));
    assert.match(markup, new RegExp(`>${variant}<\\/span>$`));
  }
});

test("Badge forwards custom classes, ARIA, and data attributes", () => {
  const markup = render(
    h(
      Badge,
      {
        "aria-label": "Deployment status",
        className: "custom-badge",
        "data-state": "ready",
      },
      "Ready",
    ),
  );

  assert.match(markup, /aria-label="Deployment status"/);
  assert.match(markup, /class="[^"]*custom-badge/);
  assert.match(markup, /data-state="ready"/);
});

test("Badge asChild composes its styles and attributes onto a link", () => {
  const markup = render(
    h(
      Badge,
      { asChild: true, variant: "link", "aria-label": "Release notes" },
      h("a", { href: "/releases" }, "Release notes"),
    ),
  );

  assert.match(markup, /^<a/);
  assert.match(markup, /href="\/releases"/);
  assert.match(markup, /aria-label="Release notes"/);
  assert.match(markup, /data-slot="badge"/);
  assert.match(markup, /data-variant="link"/);
  assert.match(markup, /underline-offset-4/);
});
