import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Alert defaults to the default variant and alert semantics", () => {
  const markup = render(h(Alert, { id: "payment-notice" }, "Update complete"));

  assert.match(markup, /data-slot="alert"/);
  assert.match(markup, /data-variant="default"/);
  assert.match(markup, /role="alert"/);
  assert.match(markup, /id="payment-notice"/);
  assert.match(markup, /border-glossy-border/);
});

test("Alert supports destructive styling and overridable live-region semantics", () => {
  const markup = render(
    h(
      Alert,
      {
        variant: "destructive",
        role: "status",
        "aria-live": "polite",
        className: "custom-alert",
      },
      "A service needs attention.",
    ),
  );

  assert.match(markup, /data-variant="destructive"/);
  assert.match(markup, /role="status"/);
  assert.match(markup, /aria-live="polite"/);
  assert.match(markup, /border-glossy-danger/);
  assert.match(markup, /custom-alert/);
});

test("Alert title, description, and action compose with native content", () => {
  const markup = render(
    h(
      Alert,
      null,
      h(AlertTitle, { id: "backup-title" }, "Backups are ready"),
      h(
        AlertDescription,
        null,
        h("p", null, "Your workspace backup has finished."),
      ),
      h(
        AlertAction,
        null,
        h("a", { href: "/backups" }, "View backup"),
      ),
    ),
  );

  assert.match(markup, /<h3[^>]*data-slot="alert-title"[^>]*id="backup-title"/);
  assert.match(markup, /data-slot="alert-description"/);
  assert.match(markup, /Your workspace backup has finished\./);
  assert.match(markup, /data-slot="alert-action"/);
  assert.match(markup, /href="\/backups"/);
});
