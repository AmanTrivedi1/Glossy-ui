import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  ScrollArea,
  ScrollAreaViewport,
  ScrollBar,
} from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("ScrollArea composes a root, viewport, and vertical scrollbar", () => {
  const markup = render(
    createElement(
      ScrollArea,
      {
        className: "h-48 w-64",
        dir: "rtl",
        id: "release-area",
        type: "always",
      },
      createElement(
        ScrollAreaViewport,
        { "aria-label": "Release tags", className: "p-glossy-3" },
        "v1.0.0",
      ),
      createElement(ScrollBar, { orientation: "vertical" }),
    ),
  );

  assert.match(markup, /data-slot="scroll-area"/);
  assert.match(markup, /class="[^"]*h-48 w-64/);
  assert.match(markup, /dir="rtl"/);
  assert.match(markup, /data-slot="scroll-area-viewport"/);
  assert.match(markup, /aria-label="Release tags"/);
  assert.match(markup, /tabindex="0"/);
  assert.match(markup, /data-slot="scroll-bar"/);
  assert.match(markup, /data-orientation="vertical"/);
  assert.match(markup, /v1\.0\.0/);
});

test("ScrollBar supports horizontal orientation and custom classes", () => {
  const markup = render(
    createElement(
      ScrollArea,
      { className: "h-40 w-full", type: "always" },
      createElement(ScrollAreaViewport, null, "Featured collections"),
      createElement(ScrollBar, {
        className: "custom-scrollbar",
        orientation: "horizontal",
      }),
    ),
  );

  assert.match(markup, /data-orientation="horizontal"/);
  assert.match(markup, /h-2\.5 w-full flex-col border-t border-t-transparent/);
  assert.match(markup, /custom-scrollbar/);
});
