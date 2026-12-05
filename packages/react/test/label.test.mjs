import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Label } from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Label renders a native label with an associated control and forwards props", () => {
  const markup = render(
    h(
      Label,
      {
        "aria-describedby": "terms-help",
        className: "custom-label",
        htmlFor: "terms",
        id: "terms-label",
      },
      "Accept terms and conditions",
    ),
  );

  assert.match(markup, /^<label/);
  assert.match(markup, /for="terms"/);
  assert.match(markup, /id="terms-label"/);
  assert.match(markup, /aria-describedby="terms-help"/);
  assert.match(markup, /data-slot="label"/);
  assert.match(markup, /class="[^"]*custom-label/);
  assert.match(markup, />Accept terms and conditions<\/label>$/);
});
