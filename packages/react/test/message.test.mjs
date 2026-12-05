import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Message defaults to start alignment and forwards native attributes", () => {
  const markup = render(
    h(Message, {
      "aria-label": "Assistant message",
      id: "assistant-message",
    }),
  );

  assert.match(markup, /data-slot="message"/);
  assert.match(markup, /data-align="start"/);
  assert.match(markup, /aria-label="Assistant message"/);
  assert.match(markup, /id="assistant-message"/);
});

test("Message supports end alignment and custom classes", () => {
  const markup = render(
    h(Message, {
      align: "end",
      className: "custom-message",
    }),
  );

  assert.match(markup, /data-align="end"/);
  assert.match(markup, /data-\[align=end\]:flex-row-reverse/);
  assert.match(markup, /class="[^"]*custom-message/);
});

test("MessageGroup and message slots compose and forward attributes", () => {
  const markup = render(
    h(
      MessageGroup,
      { "aria-label": "Conversation", role: "list" },
      h(
        Message,
        { role: "listitem" },
        h(MessageAvatar, { "aria-hidden": "true" }),
        h(
          MessageContent,
          null,
          h(MessageHeader, null, "Assistant"),
          h("div", null, "How can I help?"),
          h(MessageFooter, null, "Delivered"),
        ),
      ),
    ),
  );

  assert.match(markup, /data-slot="message-group"/);
  assert.match(markup, /aria-label="Conversation"/);
  assert.match(markup, /role="listitem"/);
  assert.match(markup, /data-slot="message-avatar"/);
  assert.match(
    markup,
    /group-has-\[\[data-slot=message-footer\]\]\/message:mb-glossy-6/,
  );
  assert.match(markup, /data-slot="message-content"/);
  assert.match(markup, /data-slot="message-header"/);
  assert.match(markup, /data-slot="message-footer"/);
  assert.match(markup, /group-data-\[align=end\]\/message:justify-end/);
});
