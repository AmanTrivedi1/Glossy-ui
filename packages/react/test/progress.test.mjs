import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "../dist/index.js";

const h = createElement;
const render = (element) => renderToStaticMarkup(element);

test("Progress defaults to a determinate accessible progress bar", () => {
  const markup = render(
    h(Progress, { "aria-label": "Installation progress", value: 33 }),
  );

  assert.match(markup, /role="progressbar"/);
  assert.match(markup, /aria-valuemin="0"/);
  assert.match(markup, /aria-valuemax="100"/);
  assert.match(markup, /aria-valuenow="33"/);
  assert.match(markup, /aria-valuetext="33%"/);
  assert.match(markup, /data-slot="progress-track"/);
  assert.match(markup, /data-slot="progress-indicator"/);
});

test("Progress composition renders a label, formatted value, and proportional indicator", () => {
  const markup = render(
    h(
      Progress,
      { "aria-label": "Upload progress", max: 80, value: 28 },
      h(ProgressLabel, null, "Upload progress"),
      h(ProgressValue),
      h(ProgressTrack, null, h(ProgressIndicator)),
    ),
  );

  assert.match(markup, /data-slot="progress-label">Upload progress/);
  assert.match(markup, /data-slot="progress-value">35%/);
  assert.match(markup, /aria-valuenow="28"/);
  assert.match(markup, /aria-valuetext="35%"/);
  assert.match(markup, /transform:scaleX\(0\.35\)/);
});

test("indeterminate Progress omits its numeric value and exposes indeterminate state", () => {
  const markup = render(
    h(
      Progress,
      { "aria-label": "Processing", value: null },
      h(ProgressTrack, null, h(ProgressIndicator)),
    ),
  );

  assert.match(markup, /data-state="indeterminate"/);
  assert.doesNotMatch(markup, /aria-valuenow=/);
  assert.match(markup, /data-slot="progress-indicator"/);
  assert.match(markup, /width:35%/);
});
