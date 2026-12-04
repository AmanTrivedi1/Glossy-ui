import assert from "node:assert/strict";
import test, { afterEach } from "node:test";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  pretendToBeVisual: true,
  url: "http://localhost",
});
const nodeClearTimeout = globalThis.clearTimeout.bind(globalThis);
globalThis.clearTimeout = (handle) => {
  if (typeof handle === "number") dom.window.clearTimeout(handle);
  nodeClearTimeout(handle);
};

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
const { act, cleanup, fireEvent, render, screen, waitFor } = await import(
  "@testing-library/react"
);
const userEvent = (await import("@testing-library/user-event")).default;
const {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} = await import("../dist/index.js");

const h = React.createElement;

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

function createHoverCard(rootProps = {}, contentProps = {}, content = "Profile preview") {
  return h(
    HoverCard,
    { openDelay: 0, closeDelay: 30, ...rootProps },
    h(
      HoverCardTrigger,
      { asChild: true },
      h("button", { type: "button" }, "Open profile"),
    ),
    h(HoverCardContent, contentProps, content),
  );
}

test("HoverCard opens after the configured hover delay", async () => {
  const user = userEvent.setup();
  render(
    createHoverCard(
      { openDelay: 30 },
      { side: "top", align: "end" },
    ),
  );

  const trigger = screen.getByRole("button", { name: "Open profile" });
  assert.equal(screen.queryByText("Profile preview"), null);
  await user.hover(trigger);
  assert.equal(screen.queryByText("Profile preview"), null);

  const content = await screen.findByText("Profile preview");
  const contentRoot = content.closest('[data-slot="hover-card-content"]');
  assert.equal(contentRoot.getAttribute("data-side"), "top");
  assert.equal(contentRoot.getAttribute("data-align"), "end");
  assert.equal(contentRoot.getAttribute("role"), "tooltip");
  assert.equal(trigger.getAttribute("aria-describedby"), contentRoot.id);
});

test("HoverCard closes after the configured close delay", async () => {
  const user = userEvent.setup();
  render(createHoverCard({}, {}, "Delayed content"));

  await user.hover(screen.getByRole("button", { name: "Open profile" }));
  assert.ok(await screen.findByText("Delayed content"));
  await user.unhover(screen.getByRole("button", { name: "Open profile" }));
  assert.ok(screen.getByText("Delayed content"));
  await act(async () => new Promise((resolve) => setTimeout(resolve, 50)));
  assert.equal(screen.queryByText("Delayed content"), null);
});

test("moving the pointer from trigger into content does not close the card", async () => {
  const user = userEvent.setup();
  const pointerEvents = [];
  render(
    createHoverCard(
      {
        closeDelay: 500,
        onOpenChange: (open) => pointerEvents.push(open ? "open" : "closed"),
      },
      {
        onPointerEnter: () => pointerEvents.push("content-enter"),
        onPointerLeave: () => pointerEvents.push("content-leave"),
      },
      "Persistent content",
    ),
  );

  const trigger = screen.getByRole("button", { name: "Open profile" });
  await user.hover(trigger);
  const content = await screen.findByText("Persistent content");
  const contentRoot = content.closest('[data-slot="hover-card-content"]');
  await user.hover(contentRoot);
  assert.deepEqual(pointerEvents, ["open", "content-enter"]);

  await act(async () => new Promise((resolve) => setTimeout(resolve, 550)));
  assert.deepEqual(pointerEvents, ["open", "content-enter"]);
  assert.ok(screen.getByText("Persistent content"));

  await user.unhover(contentRoot);
  await act(async () => new Promise((resolve) => setTimeout(resolve, 550)));
  assert.equal(screen.queryByText("Persistent content"), null);
});

test("HoverCard supports controlled state and reports requested changes", async () => {
  const onOpenChange = [];
  const controlled = render(
    createHoverCard({ open: false, onOpenChange: (open) => onOpenChange.push(open) }),
  );

  await userEvent.setup().hover(screen.getByRole("button", { name: "Open profile" }));
  await act(async () => new Promise((resolve) => setTimeout(resolve, 10)));
  assert.deepEqual(onOpenChange, [true]);
  assert.equal(screen.queryByText("Profile preview"), null);

  controlled.rerender(
    createHoverCard({ open: true, onOpenChange: (open) => onOpenChange.push(open) }),
  );
  assert.ok(screen.getByText("Profile preview"));
});

test("keyboard focus opens HoverCard and Escape closes it", async () => {
  const user = userEvent.setup();
  render(createHoverCard({}, {}, "Keyboard content"));

  await user.tab();
  const trigger = screen.getByRole("button", { name: "Open profile" });
  assert.equal(document.activeElement, trigger);
  assert.ok(await screen.findByText("Keyboard content"));
  await user.keyboard("{Escape}");
  await waitFor(() => assert.equal(screen.queryByText("Keyboard content"), null));
  assert.equal(document.activeElement, trigger);
});

test("touch pointer entry is ignored while focus remains an accessible fallback", async () => {
  render(createHoverCard({}, {}, "Touch fallback"));
  const trigger = screen.getByRole("button", { name: "Open profile" });

  fireEvent.pointerEnter(trigger, { pointerType: "touch" });
  assert.equal(screen.queryByText("Touch fallback"), null);
  fireEvent.touchStart(trigger);
  assert.ok(await screen.findByText("Touch fallback"));
});

test("unmounting clears a pending close timer", async () => {
  const onOpenChange = [];
  const view = render(
    createHoverCard({
      open: true,
      closeDelay: 100,
      onOpenChange: (open) => onOpenChange.push(open),
    }),
  );

  await userEvent.setup().unhover(screen.getByRole("button", { name: "Open profile" }));
  view.unmount();
  await act(async () => new Promise((resolve) => setTimeout(resolve, 150)));
  assert.deepEqual(onOpenChange, []);
});
