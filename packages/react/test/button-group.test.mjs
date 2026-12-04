import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("ButtonGroup defaults to a labelled horizontal group", () => {
  const markup = render(
    h(
      ButtonGroup,
      { "aria-label": "Formatting actions" },
      h(Button, { type: "button" }, "Bold"),
      h(Button, { type: "button" }, "Italic"),
    ),
  );

  assert.match(markup, /role="group"/);
  assert.match(markup, /aria-label="Formatting actions"/);
  assert.match(markup, /aria-orientation="horizontal"/);
  assert.match(markup, /data-orientation="horizontal"/);
  assert.match(markup, /data-slot="button-group"/);
  assert.match(markup, /data-slot="button"/);
});

test("ButtonGroup supports vertical orientation and native attributes", () => {
  const markup = render(
    h(
      ButtonGroup,
      { "aria-label": "Zoom controls", className: "custom-group", id: "zoom", orientation: "vertical" },
      h(Button, { type: "button" }, "In"),
      h(Button, { type: "button" }, "Out"),
    ),
  );

  assert.match(markup, /aria-orientation="vertical"/);
  assert.match(markup, /data-orientation="vertical"/);
  assert.match(markup, /custom-group/);
  assert.match(markup, /id="zoom"/);
  assert.match(markup, /flex-col/);
});

test("ButtonGroupSeparator defaults to vertical and accepts an explicit orientation", () => {
  const horizontal = render(
    h(
      ButtonGroup,
      null,
      h(Button, null, "One"),
      h(ButtonGroupSeparator),
      h(Button, null, "Two"),
    ),
  );
  const vertical = render(
    h(
      ButtonGroup,
      { orientation: "vertical" },
      h(Button, null, "One"),
      h(ButtonGroupSeparator),
      h(Button, null, "Two"),
    ),
  );
  const overridden = render(
    h(
      ButtonGroup,
      null,
      h(ButtonGroupSeparator, { orientation: "horizontal" }),
    ),
  );

  assert.match(horizontal, /data-slot="button-group-separator"/);
  assert.match(horizontal, /aria-orientation="vertical"/);
  assert.match(vertical, /aria-orientation="vertical"/);
  assert.match(overridden, /aria-orientation="horizontal"/);
});

test("ButtonGroupText composes native children and custom elements", () => {
  const nativeMarkup = render(
    h(ButtonGroup, null, h(ButtonGroupText, null, "Zoom")),
  );
  const customMarkup = render(
    h(
      ButtonGroupText,
      { asChild: true, className: "custom-text" },
      h("label", { htmlFor: "search" }, "Search"),
    ),
  );

  assert.match(nativeMarkup, /data-slot="button-group-text"/);
  assert.match(nativeMarkup, />Zoom<\/span>/);
  assert.match(customMarkup, /^<label/);
  assert.match(customMarkup, /htmlFor="search"|for="search"/);
  assert.match(customMarkup, /custom-text/);
  assert.match(customMarkup, /data-slot="button-group-text"/);
});
