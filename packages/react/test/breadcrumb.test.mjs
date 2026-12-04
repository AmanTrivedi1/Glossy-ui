import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Breadcrumb renders a labelled navigation landmark and ordered list", () => {
  const markup = render(
    h(
      Breadcrumb,
      null,
      h(
        BreadcrumbList,
        null,
        h(
          BreadcrumbItem,
          null,
          h(BreadcrumbLink, { href: "/" }, "Home"),
        ),
        h(BreadcrumbSeparator),
        h(
          BreadcrumbItem,
          null,
          h(BreadcrumbPage, null, "Components"),
        ),
      ),
    ),
  );

  assert.match(markup, /<nav[^>]*aria-label="breadcrumb"[^>]*>/);
  assert.match(markup, /data-slot="breadcrumb-list"/);
  assert.match(markup, /data-slot="breadcrumb-item"/);
  assert.match(markup, /href="\/"/);
  assert.match(markup, /aria-current="page"/);
  assert.match(markup, /aria-hidden="true"/);
  assert.match(markup, /<svg/);
});

test("Breadcrumb supports a custom accessible label and separator", () => {
  const markup = render(
    h(
      Breadcrumb,
      { "aria-label": "Project location" },
      h(
        BreadcrumbList,
        null,
        h(BreadcrumbSeparator, null, "·"),
      ),
    ),
  );

  assert.match(markup, /aria-label="Project location"/);
  assert.match(markup, /role="presentation"/);
  assert.match(markup, /aria-hidden="true"/);
  assert.match(markup, />·<\/li>/);
});

test("BreadcrumbLink composes its attributes onto a custom link element", () => {
  const markup = render(
    h(
      BreadcrumbLink,
      { asChild: true, className: "custom-link" },
      h("a", { href: "/projects" }, "Projects"),
    ),
  );

  assert.match(markup, /^<a/);
  assert.match(markup, /href="\/projects"/);
  assert.match(markup, /custom-link/);
  assert.match(markup, /data-slot="breadcrumb-link"/);
});

test("BreadcrumbEllipsis exposes a screen-reader label", () => {
  const markup = render(h(BreadcrumbEllipsis, { className: "custom-ellipsis" }));

  assert.match(markup, /data-slot="breadcrumb-ellipsis"/);
  assert.match(markup, /class="[^"]*custom-ellipsis/);
  assert.match(markup, /aria-hidden="true">\.\.\.<\/span>/);
  assert.match(markup, /class="sr-only">More pages<\/span>/);
});
