import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Card defaults to the semantic surface variant", () => {
  const markup = render(createElement(Card, { children: "Summary" }));

  assert.match(markup, /<div[^>]*data-slot="card"/);
  assert.match(markup, /data-variant="default"/);
  assert.match(markup, /bg-glossy-surface/);
  assert.match(markup, /border-glossy-border/);
  assert.match(markup, /text-glossy-foreground/);
  assert.doesNotMatch(markup, /\srole=/);
  assert.doesNotMatch(markup, /\stabindex=/i);
});

test("Card variants select their static material classes", () => {
  const variants = [
    ["default", "shadow-glossy-sm"],
    ["glass", "glossy-glass"],
    ["elevated", "bg-glossy-surface-raised"],
  ];

  for (const [variant, expectedClass] of variants) {
    const markup = render(createElement(Card, { variant }));
    assert.match(markup, new RegExp(`data-variant="${variant}"`));
    assert.match(markup, new RegExp(expectedClass));
  }
});

test("Card slots compose semantic headings and content in order", () => {
  const markup = render(
    createElement(
      Card,
      null,
      createElement(
        CardHeader,
        null,
        createElement(CardTitle, null, "A calmer workspace"),
        createElement(CardDescription, null, "A short supporting detail."),
      ),
      createElement(CardContent, null, "Primary card content."),
      createElement(CardFooter, null, "Updated just now"),
    ),
  );

  const titleIndex = markup.indexOf("<h3");
  const descriptionIndex = markup.indexOf("<p");
  const contentIndex = markup.indexOf("Primary card content.");
  const footerIndex = markup.indexOf("Updated just now");

  assert.ok(titleIndex >= 0);
  assert.ok(descriptionIndex > titleIndex);
  assert.ok(contentIndex > descriptionIndex);
  assert.ok(footerIndex > contentIndex);
});

test("className and native HTML attributes are forwarded", () => {
  const markup = render(
    createElement(
      Card,
      { className: "custom-card", id: "summary-card" },
      createElement(
        CardHeader,
        null,
        createElement(CardTitle, { className: "custom-title" }, "Summary"),
      ),
    ),
  );

  assert.match(markup, /class="[^"]*custom-card/);
  assert.match(markup, /id="summary-card"/);
  assert.match(markup, /class="[^"]*custom-title/);
});
