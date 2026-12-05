import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Kbd, KbdGroup } from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Kbd renders the native keyboard input element and forwards props", () => {
  const markup = render(
    h(Kbd, { "aria-label": "Command key", id: "command-key" }, "⌘"),
  );

  assert.match(markup, /^<kbd/);
  assert.match(markup, /data-slot="kbd"/);
  assert.match(markup, /aria-label="Command key"/);
  assert.match(markup, /id="command-key"/);
  assert.match(markup, />⌘<\/kbd>$/);
});

test("Kbd and KbdGroup compose shortcut sequences with custom classes", () => {
  const markup = render(
    h(
      KbdGroup,
      {
        "aria-label": "Bold shortcut",
        className: "custom-shortcut",
        role: "group",
      },
      h(Kbd, null, "Ctrl"),
      h("span", { "aria-hidden": "true" }, "+"),
      h(Kbd, null, "B"),
    ),
  );

  assert.match(markup, /data-slot="kbd-group"/);
  assert.match(markup, /aria-label="Bold shortcut"/);
  assert.match(markup, /role="group"/);
  assert.match(markup, /class="[^"]*custom-shortcut/);
  assert.equal((markup.match(/data-slot="kbd"/g) ?? []).length, 2);
  assert.match(markup, />Ctrl<\/kbd>/);
  assert.match(markup, />B<\/kbd>/);
});
