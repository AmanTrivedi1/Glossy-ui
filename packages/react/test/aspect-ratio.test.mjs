import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AspectRatio } from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("AspectRatio renders the requested ratio and fills its content layer", () => {
  const markup = render(
    h(
      AspectRatio,
      { ratio: 16 / 9, "aria-label": "Video preview" },
      h("span", null, "Preview"),
    ),
  );

  assert.match(markup, /data-slot="aspect-ratio"/);
  assert.match(markup, /style="[^"]*aspect-ratio: ?1\.7777777777777777/);
  assert.match(markup, /data-slot="aspect-ratio-content"/);
  assert.match(markup, /aria-label="Video preview"/);
  assert.match(markup, /<span>Preview<\/span>/);
});

test("AspectRatio forwards div props and style while keeping ratio authoritative", () => {
  const markup = render(
    h(AspectRatio, {
      className: "custom-frame",
      id: "artwork",
      ratio: 4 / 3,
      style: { aspectRatio: 1, opacity: 0.8 },
      title: "Artwork frame",
    }),
  );

  assert.match(markup, /class="[^"]*custom-frame/);
  assert.match(markup, /id="artwork"/);
  assert.match(markup, /title="Artwork frame"/);
  assert.match(markup, /style="[^"]*aspect-ratio: ?1\.3333333333333333/);
  assert.match(markup, /style="[^"]*opacity:0\.8/);
  assert.doesNotMatch(markup, /aspect-ratio: ?1(?:;|")/);
});

test("AspectRatio rejects non-positive and non-finite ratios", () => {
  for (const ratio of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(
      () => render(h(AspectRatio, { ratio })),
      {
        message: "AspectRatio requires a positive, finite ratio.",
        name: "RangeError",
      },
    );
  }
});
