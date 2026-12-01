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
const { act, cleanup, fireEvent, render, screen, within } = await import(
  "@testing-library/react"
);
const userEvent = (await import("@testing-library/user-event")).default;
const {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} = await import("../dist/index.js");

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
  delete window.matchMedia;
});

function createSidebar({
  children,
  collapsible = "icon",
  defaultOpen = true,
  ...providerProps
} = {}) {
  return React.createElement(
    SidebarProvider,
    { defaultOpen, ...providerProps },
    React.createElement(
      Sidebar,
      { collapsible },
      React.createElement(
        SidebarContent,
        null,
        React.createElement(
          SidebarGroup,
          null,
          React.createElement(SidebarGroupLabel, null, "Workspace"),
          React.createElement(
            SidebarMenu,
            null,
            React.createElement(
              SidebarMenuItem,
              null,
              React.createElement(
                SidebarMenuButton,
                { asChild: true, isActive: true, tooltip: "Overview" },
                React.createElement("a", { href: "#overview" }, "Overview"),
              ),
            ),
          ),
        ),
      ),
    ),
    React.createElement(SidebarTrigger, null, "Toggle navigation"),
    React.createElement(SidebarInset, null, "Page content"),
    children,
  );
}

function setMobileViewport(matches) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: (media) => ({
      matches,
      media,
      onchange: null,
      addEventListener() {},
      removeEventListener() {},
    }),
  });
}

test("SidebarProvider controls uncontrolled expanded and collapsed states", async () => {
  const user = userEvent.setup();
  render(createSidebar());

  const sidebar = screen.getByRole("complementary", {
    name: "Primary navigation",
  });
  const trigger = screen.getByRole("button", { name: "Toggle sidebar" });

  assert.equal(sidebar.getAttribute("data-state"), "expanded");
  assert.equal(trigger.getAttribute("aria-expanded"), "true");

  await user.click(trigger);

  assert.equal(sidebar.getAttribute("data-state"), "collapsed");
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
});

test("SidebarProvider supports controlled open state", async () => {
  const user = userEvent.setup();
  const onOpenChange = (open) => {
    assert.equal(open, false);
  };
  render(createSidebar({ open: true, onOpenChange }));

  await user.click(screen.getByRole("button", { name: "Toggle sidebar" }));

  assert.equal(
    screen
      .getByRole("complementary", { name: "Primary navigation" })
      .getAttribute("data-state"),
    "expanded",
  );
});

test("Sidebar starts collapsed when defaultOpen is false", () => {
  render(createSidebar({ defaultOpen: false }));

  assert.equal(
    screen
      .getByRole("complementary", { name: "Primary navigation" })
      .getAttribute("data-state"),
    "collapsed",
  );
});

test(
  "Sidebar keyboard shortcut toggles state and ignores editable targets",
  async () => {
  render(
    React.createElement(
      SidebarProvider,
      null,
      React.createElement(
        Sidebar,
        null,
        React.createElement(SidebarContent, null, "Navigation"),
      ),
      React.createElement("input", { "aria-label": "Search" }),
    ),
  );

  const sidebar = screen.getByRole("complementary");
  const input = screen.getByRole("textbox", { name: "Search" });
  await act(async () => {
    input.dispatchEvent(
      new KeyboardEvent("keydown", {
        bubbles: true,
        cancelable: true,
        ctrlKey: true,
        key: "b",
      }),
    );
    },
  );
  assert.equal(sidebar.getAttribute("data-state"), "expanded");

  await act(async () => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", {
        bubbles: true,
        cancelable: true,
        ctrlKey: true,
        key: "b",
      }),
    );
  });
  assert.equal(sidebar.getAttribute("data-state"), "collapsed");
});

test("Sidebar menu links expose active navigation semantics and support asChild", () => {
  render(createSidebar());

  const link = screen.getByRole("link", { name: "Overview" });
  assert.equal(link.getAttribute("href"), "#overview");
  assert.equal(link.getAttribute("aria-current"), "page");
  assert.equal(link.getAttribute("data-active"), "true");
});

test("Sidebar composition supports nested Collapsible navigation", async () => {
  const user = userEvent.setup();
  render(
    React.createElement(
      SidebarProvider,
      null,
      React.createElement(
        Sidebar,
        null,
        React.createElement(
          SidebarContent,
          null,
          React.createElement(
            SidebarGroup,
            null,
            React.createElement(
              SidebarMenu,
              null,
              React.createElement(
                SidebarMenuItem,
                null,
                React.createElement(
                  Collapsible,
                  null,
                  React.createElement(
                    CollapsibleTrigger,
                    { asChild: true },
                    React.createElement(
                      SidebarMenuButton,
                      { closeOnSelect: false },
                      "Projects",
                    ),
                  ),
                  React.createElement(
                    CollapsibleContent,
                    null,
                    React.createElement(
                      SidebarMenu,
                      null,
                      React.createElement(
                        SidebarMenuItem,
                        null,
                        React.createElement(
                          SidebarMenuButton,
                          { asChild: true },
                          React.createElement(
                            "a",
                            { href: "/projects/one" },
                            "Project one",
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );

  const trigger = screen.getByRole("button", { name: "Projects" });
  await user.click(trigger);
  assert.equal(trigger.getAttribute("aria-expanded"), "true");
  assert.ok(screen.getByRole("link", { name: "Project one" }));
});

test("mobile Sidebar reuses Sheet and closes after navigation", async () => {
  setMobileViewport(true);
  const user = userEvent.setup();
  render(createSidebar());

  const toggle = screen.getByRole("button", { name: "Toggle sidebar" });
  await user.click(toggle);

  const dialog = screen.getByRole("dialog", { name: "Primary navigation" });
  assert.ok(dialog);
  assert.ok(within(dialog).getByRole("link", { name: "Overview" }));

  await user.click(within(dialog).getByRole("link", { name: "Overview" }));
  assert.equal(screen.queryByRole("dialog"), null);
});

test("mobile Sidebar closes through the Sheet close control", async () => {
  setMobileViewport(true);
  const user = userEvent.setup();
  render(createSidebar());

  const toggle = screen.getByRole("button", { name: "Toggle sidebar" });
  await user.click(toggle);
  assert.ok(screen.getByRole("dialog", { name: "Primary navigation" }));

  await user.click(screen.getByRole("button", { name: "Close sheet" }));

  assert.equal(screen.queryByRole("dialog"), null);
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
});

test("mobile Sidebar restores focus to its trigger after Escape", async () => {
  setMobileViewport(true);
  const user = userEvent.setup();
  render(createSidebar());

  const toggle = screen.getByRole("button", { name: "Toggle sidebar" });
  await user.click(toggle);
  assert.ok(screen.getByRole("dialog", { name: "Primary navigation" }));

  await user.keyboard("{Escape}");

  assert.equal(screen.queryByRole("dialog"), null);
  assert.equal(document.activeElement, toggle);
});

test("useSidebar throws when used outside SidebarProvider", () => {
  function InvalidConsumer() {
    useSidebar();
    return null;
  }

  assert.throws(
    () => render(React.createElement(InvalidConsumer)),
    /useSidebar must be used within a SidebarProvider/,
  );
});
