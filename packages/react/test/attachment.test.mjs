import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Attachment exposes its state, size, orientation, and native attributes", () => {
  const markup = render(
    h(Attachment, {
      "aria-label": "Quarterly report",
      id: "report",
      orientation: "vertical",
      size: "xs",
      state: "error",
    }),
  );

  assert.match(markup, /data-slot="attachment"/);
  assert.match(markup, /data-state="error"/);
  assert.match(markup, /data-size="xs"/);
  assert.match(markup, /data-orientation="vertical"/);
  assert.match(markup, /border-glossy-danger/);
  assert.match(markup, /aria-label="Quarterly report"/);
  assert.match(markup, /id="report"/);
});

test("Attachment parts compose icons, image media, metadata, and actions", () => {
  const markup = render(
    h(
      Attachment,
      null,
      h(AttachmentMedia, null, h("svg", { "aria-hidden": "true" })),
      h(
        AttachmentContent,
        null,
        h(AttachmentTitle, null, "workspace.pdf"),
        h(AttachmentDescription, null, "PDF · 820 KB"),
      ),
      h(
        AttachmentActions,
        null,
        h(AttachmentAction, { "aria-label": "Remove workspace.pdf" }, "×"),
      ),
    ),
  );

  assert.match(markup, /data-slot="attachment-media"/);
  assert.match(markup, /data-slot="attachment-content"/);
  assert.match(markup, /data-slot="attachment-title"/);
  assert.match(markup, /workspace\.pdf/);
  assert.match(markup, /data-slot="attachment-description"/);
  assert.match(markup, /PDF · 820 KB/);
  assert.match(markup, /data-slot="attachment-actions"/);
  assert.match(markup, /data-slot="attachment-action"/);
  assert.match(markup, /aria-label="Remove workspace\.pdf"/);
  assert.match(markup, /<button/);
});

test("AttachmentMedia marks image previews for image sizing", () => {
  const markup = render(
    h(
      AttachmentMedia,
      { variant: "image" },
      h("img", { alt: "Workspace", src: "/workspace.jpg" }),
    ),
  );

  assert.match(markup, /data-variant="image"/);
  assert.match(markup, /alt="Workspace"/);
  assert.match(markup, /src="\/workspace\.jpg"/);
});

test("AttachmentTrigger layers an accessible link over the card", () => {
  const markup = render(
    h(
      Attachment,
      null,
      h(
        AttachmentTrigger,
        { asChild: true },
        h("a", { "aria-label": "Open report preview", href: "/report" }),
      ),
      h(AttachmentTitle, null, "report.pdf"),
    ),
  );

  assert.match(markup, /data-slot="attachment-trigger"/);
  assert.match(markup, /href="\/report"/);
  assert.match(markup, /aria-label="Open report preview"/);
  assert.match(markup, /glossy-attachment-trigger/);
});

test("AttachmentTrigger defaults to a non-submitting button and supports disabled", () => {
  const markup = render(
    h(AttachmentTrigger, {
      "aria-label": "Open report preview",
      disabled: true,
    }),
  );

  assert.match(markup, /<button/);
  assert.match(markup, /aria-label="Open report preview"/);
  assert.match(markup, /disabled=""/);
  assert.match(markup, /type="button"/);
});

test("AttachmentGroup forwards group semantics and native div attributes", () => {
  const markup = render(
    h(
      AttachmentGroup,
      { "aria-label": "Attached files", role: "group", tabIndex: 0 },
      h(Attachment, null, h(AttachmentTitle, null, "report.pdf")),
    ),
  );

  assert.match(markup, /data-slot="attachment-group"/);
  assert.match(markup, /aria-label="Attached files"/);
  assert.match(markup, /role="group"/);
  assert.match(markup, /tabindex="0"/);
  assert.match(markup, /data-slot="attachment"/);
});
