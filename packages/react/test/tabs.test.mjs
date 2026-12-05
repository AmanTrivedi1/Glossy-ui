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
  "HTMLButtonElement",
  "HTMLDivElement",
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
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { cleanup, render, screen } = await import("@testing-library/react");
const userEvent = (await import("@testing-library/user-event")).default;
const { Tabs, TabsContent, TabsList, TabsTrigger } = await import(
  "../dist/index.js"
);

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

const tab = (value, label, props = {}) =>
  React.createElement(TabsTrigger, { value, ...props }, label);

const tabs = (props = {}) =>
  React.createElement(
    Tabs,
    props,
    React.createElement(
      TabsList,
      { "aria-label": "Project sections" },
      tab("overview", "Overview"),
      tab("activity", "Activity"),
      tab("settings", "Settings"),
    ),
    React.createElement(TabsContent, { value: "overview" }, "Overview panel"),
    React.createElement(TabsContent, { value: "activity" }, "Activity panel"),
    React.createElement(TabsContent, { value: "settings" }, "Settings panel"),
  );

test("Tabs exposes tablist relationships and the default selected panel", () => {
  render(tabs({ defaultValue: "overview" }));

  const list = screen.getByRole("tablist", { name: "Project sections" });
  const overview = screen.getByRole("tab", { name: "Overview" });

  assert.equal(list.getAttribute("data-slot"), "tabs-list");
  assert.equal(overview.getAttribute("aria-selected"), "true");
  assert.equal(screen.getByRole("tabpanel").textContent, "Overview panel");
  assert.equal(screen.getByRole("tab", { name: "Activity" }).tabIndex, -1);
});

test("uncontrolled Tabs activates a trigger by click and arrow key", async () => {
  const user = userEvent.setup();
  render(tabs({ defaultValue: "overview" }));

  const overview = screen.getByRole("tab", { name: "Overview" });
  const activity = screen.getByRole("tab", { name: "Activity" });

  await user.click(overview);
  await user.keyboard("{ArrowRight}");

  assert.equal(activity.getAttribute("aria-selected"), "true");
  assert.equal(screen.getByRole("tabpanel").textContent, "Activity panel");
});

test("controlled Tabs reports changes and renders the controlled value", async () => {
  const user = userEvent.setup();
  const changes = [];

  function ControlledTabs() {
    const [value, setValue] = React.useState("overview");

    return tabs({
      onValueChange: (nextValue) => {
        changes.push(nextValue);
        setValue(nextValue);
      },
      value,
    });
  }

  render(React.createElement(ControlledTabs));

  const activity = screen.getByRole("tab", { name: "Activity" });
  await user.click(activity);

  assert.deepEqual(changes, ["activity"]);
  assert.equal(activity.getAttribute("aria-selected"), "true");
  assert.equal(screen.getByRole("tabpanel").textContent, "Activity panel");
});

test("Tabs honors disabled triggers, orientation, and line list styling", async () => {
  const user = userEvent.setup();
  render(
    React.createElement(
      Tabs,
      { defaultValue: "overview", orientation: "vertical" },
      React.createElement(
        TabsList,
        { "aria-label": "Vertical sections", variant: "line" },
        tab("overview", "Overview"),
        tab("activity", "Activity", { disabled: true }),
        tab("settings", "Settings"),
      ),
      React.createElement(TabsContent, { value: "overview" }, "Overview panel"),
      React.createElement(TabsContent, { value: "activity" }, "Activity panel"),
      React.createElement(TabsContent, { value: "settings" }, "Settings panel"),
    ),
  );

  const list = screen.getByRole("tablist", { name: "Vertical sections" });
  const activity = screen.getByRole("tab", { name: "Activity" });
  const overview = screen.getByRole("tab", { name: "Overview" });

  assert.equal(list.getAttribute("aria-orientation"), "vertical");
  assert.equal(list.getAttribute("data-variant"), "line");
  assert.equal(activity.disabled, true);
  await user.click(overview);
  await user.keyboard("{ArrowDown}");
  assert.equal(
    screen.getByRole("tab", { name: "Settings" }).getAttribute("aria-selected"),
    "true",
  );
});
