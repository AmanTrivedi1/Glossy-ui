import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Empty,
  EmptyActions,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Empty composes a semantic title and description", () => {
  const markup = render(
    h(
      Empty,
      { "aria-labelledby": "empty-title" },
      h(
        EmptyHeader,
        null,
        h(EmptyTitle, { id: "empty-title" }, "Nothing here yet"),
        h(EmptyDescription, null, "Items you add will appear here."),
      ),
    ),
  );

  assert.match(markup, /data-slot="empty"/);
  assert.match(markup, /<h3[^>]*id="empty-title"/);
  assert.match(markup, /Nothing here yet/);
  assert.match(markup, /Items you add will appear here\./);
  assert.match(markup, /aria-labelledby="empty-title"/);
});

test("Empty supports optional custom media", () => {
  const markup = render(
    h(
      Empty,
      null,
      h(EmptyMedia, { "aria-hidden": true }, h("svg", { viewBox: "0 0 16 16" })),
    ),
  );

  assert.match(markup, /data-slot="empty-media"/);
  assert.match(markup, /aria-hidden="true"/);
  assert.match(markup, /<svg/);
});

test("Empty actions and custom children render without enforcing a layout", () => {
  const markup = render(
    h(
      Empty,
      { className: "custom-empty", id: "empty-results" },
      h(EmptyContent, null, h("p", null, "Search suggestions go here.")),
      h(
        EmptyActions,
        null,
        h("button", { type: "button" }, "Create item"),
        h("a", { href: "/help" }, "Learn more"),
      ),
    ),
  );

  assert.match(markup, /class="glossy-empty custom-empty"/);
  assert.match(markup, /id="empty-results"/);
  assert.match(markup, /Search suggestions go here\./);
  assert.match(markup, /Create item/);
  assert.match(markup, /href="\/help"/);
});
