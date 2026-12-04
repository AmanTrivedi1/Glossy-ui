import assert from "node:assert/strict";
import test, { afterEach } from "node:test";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  pretendToBeVisual: true,
  url: "http://localhost",
});

for (const key of [
  "window",
  "document",
  "HTMLElement",
  "HTMLFormElement",
  "Element",
  "Node",
  "NodeFilter",
  "MutationObserver",
  "getComputedStyle",
  "MouseEvent",
  "Event",
  "CustomEvent",
  "KeyboardEvent",
  "FocusEvent",
  "requestAnimationFrame",
  "cancelAnimationFrame",
]) {
  Object.defineProperty(globalThis, key, {
    configurable: true,
    value: key === "window" ? dom.window : dom.window[key],
  });
}

Object.defineProperty(globalThis, "navigator", {
  configurable: true,
  value: dom.window.navigator,
});
globalThis.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { cleanup, render, screen } = await import("@testing-library/react");
const userEvent = (await import("@testing-library/user-event")).default;
const { Slider } = await import("../dist/index.js");

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

const slider = (props = {}) => React.createElement(Slider, props);

test("Slider defaults to a labelled single thumb with semantic bounds", () => {
  render(
    slider({
      "aria-label": "Volume",
      defaultValue: [35],
      max: 80,
      min: 10,
    }),
  );

  const thumb = screen.getByRole("slider", { name: "Volume" });
  assert.equal(thumb.getAttribute("aria-valuemin"), "10");
  assert.equal(thumb.getAttribute("aria-valuemax"), "80");
  assert.equal(thumb.getAttribute("aria-valuenow"), "35");
  assert.equal(thumb.getAttribute("aria-orientation"), "horizontal");
  assert.equal(thumb.closest('[data-slot="slider"]') !== null, true);
});

test("Slider applies configured steps and supports uncontrolled updates", async () => {
  const user = userEvent.setup();
  render(
    slider({
      "aria-label": "Temperature",
      defaultValue: [5],
      max: 20,
      min: -10,
      step: 5,
    }),
  );

  const thumb = screen.getByRole("slider", { name: "Temperature" });
  thumb.focus();
  await user.keyboard("{ArrowRight}");
  assert.equal(thumb.getAttribute("aria-valuenow"), "10");
});

test("controlled Slider reports changes without mutating its controlled value", async () => {
  const user = userEvent.setup();
  const changes = [];
  render(
    slider({
      "aria-label": "Controlled value",
      onValueChange: (value) => changes.push(value),
      step: 5,
      value: [25],
    }),
  );

  const thumb = screen.getByRole("slider", { name: "Controlled value" });
  thumb.focus();
  await user.keyboard("{ArrowRight}");

  assert.deepEqual(changes, [[30]]);
  assert.equal(thumb.getAttribute("aria-valuenow"), "25");
});

test("Slider commits values when Home or End sets a boundary", async () => {
  const user = userEvent.setup();
  const commits = [];
  render(
    slider({
      "aria-label": "Committed value",
      defaultValue: [25],
      max: 40,
      min: 10,
      onValueCommit: (values) => commits.push(values),
      step: 5,
    }),
  );

  const thumb = screen.getByRole("slider", { name: "Committed value" });
  thumb.focus();
  await user.keyboard("{End}");

  assert.deepEqual(commits, [[40]]);
  assert.equal(thumb.getAttribute("aria-valuenow"), "40");
});

test("range and multiple-thumb sliders label every thumb", () => {
  const { unmount } = render(
    slider({
      defaultValue: [20, 80],
      minStepsBetweenThumbs: 2,
      step: 10,
    }),
  );

  assert.equal(
    screen.getByRole("slider", { name: "Minimum" }).getAttribute("aria-valuenow"),
    "20",
  );
  assert.equal(
    screen.getByRole("slider", { name: "Maximum" }).getAttribute("aria-valuenow"),
    "80",
  );

  unmount();
  render(
    slider({
      defaultValue: [10, 40, 70],
      thumbLabels: ["Low", "Mid", "High"],
    }),
  );

  assert.equal(screen.getAllByRole("slider").length, 3);
  assert.deepEqual(
    screen.getAllByRole("slider").map((thumb) => thumb.getAttribute("aria-label")),
    ["Low", "Mid", "High"],
  );
});

test("range thumbs maintain order and minimum spacing during repeated keyboard input", async () => {
  const user = userEvent.setup();
  render(
    slider({
      defaultValue: [20, 80],
      minStepsBetweenThumbs: 2,
      step: 10,
    }),
  );

  const minimum = screen.getByRole("slider", { name: "Minimum" });
  minimum.focus();
  await user.keyboard("{ArrowRight}".repeat(12));

  assert.equal(minimum.getAttribute("aria-valuenow"), "60");
  assert.equal(
    screen.getByRole("slider", { name: "Maximum" }).getAttribute("aria-valuenow"),
    "80",
  );
});

test("vertical Slider exposes its orientation and follows vertical keys", async () => {
  const user = userEvent.setup();
  render(
    slider({
      "aria-label": "Vertical volume",
      defaultValue: [40],
      orientation: "vertical",
      step: 10,
    }),
  );

  const thumb = screen.getByRole("slider", { name: "Vertical volume" });
  assert.equal(thumb.getAttribute("aria-orientation"), "vertical");
  thumb.focus();
  await user.keyboard("{ArrowUp}");
  assert.equal(thumb.getAttribute("aria-valuenow"), "50");
});

test("RTL Slider reverses horizontal arrow-key behavior", async () => {
  const user = userEvent.setup();
  render(
    slider({
      "aria-label": "RTL balance",
      defaultValue: [50],
      dir: "rtl",
      step: 10,
    }),
  );

  const thumb = screen.getByRole("slider", { name: "RTL balance" });
  thumb.focus();
  await user.keyboard("{ArrowRight}");
  assert.equal(thumb.getAttribute("aria-valuenow"), "40");
});

test("disabled Slider thumbs cannot receive keyboard focus or change value", async () => {
  const user = userEvent.setup();
  render(
    slider({
      "aria-label": "Disabled volume",
      defaultValue: [50],
      disabled: true,
    }),
  );

  const thumb = screen.getByRole("slider", { name: "Disabled volume" });
  assert.notEqual(thumb.getAttribute("tabindex"), "0");
  thumb.focus();
  await user.keyboard("{ArrowRight}");
  assert.equal(thumb.getAttribute("aria-valuenow"), "50");
});

test("Home, End, Page keys and repeated boundary input stay within bounds", async () => {
  const user = userEvent.setup();
  render(
    slider({
      "aria-label": "Bounded volume",
      defaultValue: [50],
      max: 60,
      min: 20,
      step: 5,
    }),
  );

  const thumb = screen.getByRole("slider", { name: "Bounded volume" });
  thumb.focus();
  await user.keyboard("{End}{ArrowRight}{ArrowRight}");
  assert.equal(thumb.getAttribute("aria-valuenow"), "60");
  await user.keyboard("{Home}{ArrowLeft}{ArrowLeft}");
  assert.equal(thumb.getAttribute("aria-valuenow"), "20");
  await user.keyboard("{PageUp}");
  assert.equal(thumb.getAttribute("aria-valuenow"), "60");
  await user.keyboard("{PageDown}");
  assert.equal(thumb.getAttribute("aria-valuenow"), "20");
});

test("Slider forwards accessible descriptions to each thumb", () => {
  render(
    slider({
      "aria-describedby": "range-help",
      "aria-labelledby": "range-label",
      defaultValue: [25, 75],
    }),
  );

  for (const thumb of screen.getAllByRole("slider")) {
    assert.equal(thumb.getAttribute("aria-labelledby"), "range-label");
    assert.equal(thumb.getAttribute("aria-describedby"), "range-help");
  }
});
