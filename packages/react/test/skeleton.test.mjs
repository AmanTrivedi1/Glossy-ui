import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Skeleton } from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Skeleton renders a decorative native div with reduced-motion-safe pulse", () => {
  const markup = render(h(Skeleton, { id: "profile-placeholder" }));

  assert.match(markup, /^<div/);
  assert.match(markup, /aria-hidden="true"/);
  assert.match(markup, /data-slot="skeleton"/);
  assert.match(markup, /animate-pulse/);
  assert.match(markup, /motion-reduce:animate-none/);
  assert.match(markup, /id="profile-placeholder"/);
});

test("Skeleton forwards custom classes, attributes, and aria-hidden overrides", () => {
  const markup = render(
    h(Skeleton, {
      "aria-hidden": false,
      className: "h-4 w-32",
      "data-state": "loading",
      title: "Profile placeholder",
    }),
  );

  assert.match(markup, /aria-hidden="false"/);
  assert.match(markup, /class="[^"]*h-4 w-32/);
  assert.match(markup, /data-state="loading"/);
  assert.match(markup, /title="Profile placeholder"/);
});
