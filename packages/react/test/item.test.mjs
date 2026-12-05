import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Item defaults to its standard size and variant and forwards native props", () => {
  const markup = render(
    h(Item, {
      "aria-label": "Verified profile",
      id: "profile",
    }),
  );

  assert.match(markup, /data-slot="item"/);
  assert.match(markup, /data-size="default"/);
  assert.match(markup, /data-variant="default"/);
  assert.match(markup, /aria-label="Verified profile"/);
  assert.match(markup, /id="profile"/);
});

test("Item applies outline and muted variants and compact sizes", () => {
  const markup = render(
    h(
      "div",
      null,
      h(Item, { size: "sm", variant: "outline" }),
      h(Item, { size: "xs", variant: "muted" }),
    ),
  );

  assert.match(markup, /data-size="sm"[^>]*data-variant="outline"/);
  assert.match(markup, /border-glossy-border/);
  assert.match(markup, /data-size="xs"[^>]*data-variant="muted"/);
  assert.match(markup, /bg-glossy-surface-raised\/60/);
});

test("Item composition renders media, content, actions, header, and footer", () => {
  const markup = render(
    h(
      Item,
      null,
      h(ItemHeader, null, "Workspace", h("span", null, "Active")),
      h(ItemMedia, { variant: "icon" }, h("svg", { "aria-hidden": "true" })),
      h(
        ItemContent,
        null,
        h(ItemTitle, null, "Project Atlas"),
        h(ItemDescription, null, "Shared with your team."),
      ),
      h(ItemActions, null, h("button", { type: "button" }, "Open")),
      h(ItemFooter, null, "Updated just now"),
    ),
  );

  assert.match(markup, /data-slot="item-header"/);
  assert.match(markup, /data-slot="item-media"[^>]*data-variant="icon"/);
  assert.match(markup, /data-slot="item-content"/);
  assert.match(markup, /data-slot="item-title"/);
  assert.match(markup, /Project Atlas/);
  assert.match(markup, /data-slot="item-description"/);
  assert.match(markup, /data-slot="item-actions"/);
  assert.match(markup, /data-slot="item-footer"/);
});

test("Item supports image and avatar media variants", () => {
  const markup = render(
    h(
      "div",
      null,
      h(ItemMedia, { variant: "image" }, h("img", { alt: "City skyline" })),
      h(ItemMedia, { variant: "avatar" }, h("span", null, "AC")),
    ),
  );

  assert.match(markup, /data-variant="image"/);
  assert.match(markup, /aspect-\[4\/3\]/);
  assert.match(markup, /alt="City skyline"/);
  assert.match(markup, /data-variant="avatar"/);
});

test("ItemGroup and ItemSeparator provide layout and decorative separator semantics", () => {
  const markup = render(
    h(
      ItemGroup,
      { "aria-label": "Projects" },
      h(Item, null, h(ItemTitle, null, "Project one")),
      h(ItemSeparator),
      h(Item, null, h(ItemTitle, null, "Project two")),
    ),
  );

  assert.match(markup, /data-slot="item-group"/);
  assert.match(markup, /aria-label="Projects"/);
  assert.match(markup, /data-slot="item-separator"/);
  assert.match(markup, /aria-hidden="true"/);
  assert.match(markup, /role="none"/);
});

test("Item can compose its styles and props onto a link", () => {
  const markup = render(
    h(
      Item,
      { asChild: true, className: "custom-item" },
      h("a", { href: "/docs", id: "docs-link" }, "Documentation"),
    ),
  );

  assert.match(markup, /<a/);
  assert.match(markup, /href="\/docs"/);
  assert.match(markup, /id="docs-link"/);
  assert.match(markup, /data-slot="item"/);
  assert.match(markup, /class="[^"]*custom-item/);
  assert.match(markup, /focus-visible:outline/);
});
