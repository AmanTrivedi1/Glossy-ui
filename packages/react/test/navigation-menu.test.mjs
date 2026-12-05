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
Object.defineProperty(globalThis, "ResizeObserver", {
  configurable: true,
  value: class ResizeObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
});
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { cleanup, render, screen, waitFor } = await import(
  "@testing-library/react"
);
const userEvent = (await import("@testing-library/user-event")).default;
const {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} = await import("../dist/index.js");

const h = React.createElement;

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

function createNavigationMenu(rootProps = {}) {
  return h(
    NavigationMenu,
    { "aria-label": "Primary navigation", ...rootProps },
    h(
      NavigationMenuList,
      null,
      h(
        NavigationMenuItem,
        { value: "learn" },
        h(NavigationMenuTrigger, null, "Learn"),
        h(
          NavigationMenuContent,
          null,
          h(NavigationMenuLink, { href: "#introduction" }, "Introduction"),
          h(NavigationMenuLink, { href: "#getting-started" }, "Getting started"),
        ),
      ),
      h(
        NavigationMenuItem,
        { value: "components" },
        h(NavigationMenuTrigger, null, "Components"),
        h(
          NavigationMenuContent,
          null,
          h(NavigationMenuLink, { href: "#buttons" }, "Buttons"),
        ),
      ),
      h(
        NavigationMenuItem,
        null,
        h(NavigationMenuLink, { href: "#pricing" }, "Pricing"),
      ),
      h(NavigationMenuIndicator),
    ),
  );
}

test("NavigationMenu opens content with navigation semantics and closes on Escape", async () => {
  const user = userEvent.setup();
  render(createNavigationMenu());

  const navigation = screen.getByRole("navigation", {
    name: "Primary navigation",
  });
  const trigger = screen.getByRole("button", { name: "Learn" });
  assert.equal(navigation.getAttribute("data-slot"), "navigation-menu");

  await user.click(trigger);
  screen.getByRole("link", { name: "Introduction" });
  assert.notEqual(
    navigation.querySelector('[data-slot="navigation-menu-viewport"]'),
    null,
  );

  await user.keyboard("{Escape}");
  await waitFor(() => {
    assert.equal(screen.queryByRole("link", { name: "Introduction" }), null);
    assert.equal(document.activeElement, trigger);
  });
});

test("NavigationMenu supports keyboard movement between top-level items", async () => {
  const user = userEvent.setup();
  render(createNavigationMenu());

  await user.tab();
  const learnTrigger = screen.getByRole("button", { name: "Learn" });
  const componentsTrigger = screen.getByRole("button", {
    name: "Components",
  });
  assert.equal(document.activeElement, learnTrigger);

  await user.keyboard("{ArrowRight}");
  assert.equal(document.activeElement, componentsTrigger);
});

test("NavigationMenu supports an initially active defaultValue", () => {
  render(createNavigationMenu({ defaultValue: "components" }));

  screen.getByRole("link", { name: "Buttons" });
  assert.equal(screen.queryByRole("link", { name: "Introduction" }), null);
});

test("NavigationMenu supports controlled value changes", async () => {
  const user = userEvent.setup();

  function ControlledNavigationMenu() {
    const [value, setValue] = React.useState("learn");

    return h(
      React.Fragment,
      null,
      h(
        "button",
        { onClick: () => setValue("components"), type: "button" },
        "Show components",
      ),
      createNavigationMenu({ onValueChange: setValue, value }),
    );
  }

  render(h(ControlledNavigationMenu));
  screen.getByRole("link", { name: "Introduction" });
  await user.click(screen.getByRole("button", { name: "Show components" }));

  screen.getByRole("link", { name: "Buttons" });
  assert.equal(screen.queryByRole("link", { name: "Introduction" }), null);
});

test("NavigationMenuLink composes active state and custom link elements", () => {
  render(
    h(
      NavigationMenu,
      { "aria-label": "Secondary navigation" },
      h(
        NavigationMenuList,
        null,
        h(
          NavigationMenuItem,
          null,
          h(
            NavigationMenuLink,
            { active: true, asChild: true },
            h("a", { href: "/docs" }, "Documentation"),
          ),
        ),
      ),
    ),
  );

  const link = screen.getByRole("link", { name: "Documentation" });
  assert.equal(link.getAttribute("href"), "/docs");
  assert.equal(link.getAttribute("data-active"), "");
  assert.equal(link.getAttribute("data-slot"), "navigation-menu-link");
  assert.ok(link.className.includes("text-glossy-primary"));
});

test("NavigationMenu forwards RTL direction and vertical orientation", () => {
  render(createNavigationMenu({ dir: "rtl", orientation: "vertical" }));

  const navigation = screen.getByRole("navigation", {
    name: "Primary navigation",
  });
  assert.equal(navigation.getAttribute("dir"), "rtl");
  assert.equal(navigation.getAttribute("data-orientation"), "vertical");
});
