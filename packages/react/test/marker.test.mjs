import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Marker renders a presentational root with its default variant", () => {
  const markup = render(
    h(
      Marker,
      { "aria-label": "Recent activity", id: "activity-marker" },
      h(MarkerContent, null, "Explored 4 files"),
    ),
  );

  assert.match(markup, /^<div/);
  assert.match(markup, /data-slot="marker"/);
  assert.match(markup, /data-variant="default"/);
  assert.match(markup, /aria-label="Recent activity"/);
  assert.match(markup, /id="activity-marker"/);
  assert.match(markup, /data-slot="marker-content"/);
  assert.match(markup, />Explored 4 files<\/span><\/div>$/);
});

test("Marker supports the default, border, and separator variants", () => {
  const expectedClasses = {
    default: "inline-flex",
    border: "border-b",
    separator: "before:flex-1",
  };

  for (const [variant, className] of Object.entries(expectedClasses)) {
    const markup = render(h(Marker, { variant }, variant));

    assert.match(markup, new RegExp(`data-variant="${variant}"`));
    assert.ok(markup.includes(className));
  }
});

test("MarkerIcon is decorative and forwards custom classes", () => {
  const markup = render(
    h(
      MarkerIcon,
      { className: "custom-marker-icon", id: "status-icon" },
      h("svg", { viewBox: "0 0 16 16" }),
    ),
  );

  assert.match(markup, /aria-hidden="true"/);
  assert.match(markup, /data-slot="marker-icon"/);
  assert.match(markup, /class="[^"]*custom-marker-icon/);
  assert.match(markup, /id="status-icon"/);
});

test("MarkerContent forwards native attributes and custom classes", () => {
  const markup = render(
    h(
      MarkerContent,
      { className: "custom-marker-content", id: "marker-copy" },
      "Workspace synced",
    ),
  );

  assert.match(markup, /data-slot="marker-content"/);
  assert.match(markup, /class="[^"]*custom-marker-content/);
  assert.match(markup, /id="marker-copy"/);
  assert.match(markup, />Workspace synced<\/span>$/);
});

test("Marker asChild composes marker props onto a native link", () => {
  const markup = render(
    h(
      Marker,
      { asChild: true, variant: "border", "aria-label": "Open review" },
      h("a", { href: "/reviews/42" }, h(MarkerContent, null, "Open review")),
    ),
  );

  assert.match(markup, /^<a/);
  assert.match(markup, /href="\/reviews\/42"/);
  assert.match(markup, /aria-label="Open review"/);
  assert.match(markup, /data-slot="marker"/);
  assert.match(markup, /data-variant="border"/);
  assert.match(markup, /border-b/);
});
