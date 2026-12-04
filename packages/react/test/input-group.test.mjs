import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("InputGroup provides a semantic, sized group for related controls", () => {
  const markup = render(
    createElement(
      InputGroup,
      { "aria-label": "Website address", size: "lg" },
      createElement(
        InputGroupAddon,
        { position: "inline-start" },
        createElement(InputGroupText, null, "https://"),
      ),
      createElement(InputGroupInput, {
        "aria-label": "Domain",
        name: "domain",
        placeholder: "example.com",
      }),
    ),
  );

  assert.match(markup, /data-slot="input-group"/);
  assert.match(markup, /role="group"/);
  assert.match(markup, /aria-label="Website address"/);
  assert.match(markup, /data-size="lg"/);
  assert.match(markup, /data-position="inline-start"/);
  assert.match(markup, /https:\/\/<\/span>/);
  assert.match(markup, /data-group-slot="input"/);
  assert.match(markup, /aria-label="Domain"/);
  assert.match(markup, /name="domain"/);
});

test("InputGroup forwards native input and textarea attributes", () => {
  const markup = render(
    createElement(
      InputGroup,
      null,
      createElement(InputGroupInput, {
        "aria-invalid": true,
        autoComplete: "email",
        disabled: true,
        id: "email",
        name: "email",
        required: true,
      }),
      createElement(InputGroupTextarea, {
        "aria-label": "Message",
        name: "message",
        placeholder: "Write a message",
        rows: 4,
      }),
    ),
  );

  assert.match(markup, /aria-invalid="true"/);
  assert.match(markup, /autoComplete="email"/);
  assert.match(markup, /disabled=""/);
  assert.match(markup, /id="email"/);
  assert.match(markup, /required=""/);
  assert.match(markup, /data-slot="input-group-textarea"/);
  assert.match(markup, /aria-label="Message"/);
  assert.match(markup, /name="message"/);
  assert.match(markup, /rows="4"/);
});

test("InputGroup supports block addons and composed buttons", () => {
  const markup = render(
    createElement(
      InputGroup,
      null,
      createElement(
        InputGroupAddon,
        { position: "block-start" },
        createElement(InputGroupText, null, "Message"),
      ),
      createElement(InputGroupTextarea, { "aria-label": "Message" }),
      createElement(
        InputGroupAddon,
        { position: "inline-end" },
        createElement(
          InputGroupButton,
          { "aria-label": "Send", type: "submit" },
          "Send",
        ),
      ),
    ),
  );

  assert.match(markup, /data-position="block-start"/);
  assert.match(markup, /data-position="inline-end"/);
  assert.match(markup, /data-slot="button"/);
  assert.match(markup, /data-variant="glass"/);
  assert.match(markup, /aria-label="Send"/);
  assert.match(markup, />Send<\/button>/);
});
