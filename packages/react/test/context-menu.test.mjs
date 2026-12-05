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
globalThis.DOMRect = class DOMRect {
  static fromRect(rect = {}) {
    return new this(rect.x, rect.y, rect.width, rect.height);
  }

  constructor(x = 0, y = 0, width = 0, height = 0) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.top = y;
    this.right = x + width;
    this.bottom = y + height;
    this.left = x;
  }
};
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { act, cleanup, fireEvent, render, screen, waitFor } = await import(
  "@testing-library/react"
);
const userEvent = (await import("@testing-library/user-event")).default;
const {
  Button,
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} = await import("../dist/index.js");

const h = React.createElement;

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

function createMenu(children, rootProps = {}, contentProps = {}) {
  return h(
    ContextMenu,
    rootProps,
    h(
      ContextMenuTrigger,
      { asChild: true },
      h(Button, { type: "button", variant: "glass" }, "Context target"),
    ),
    h(ContextMenuContent, contentProps, children),
  );
}

function openContextMenu(trigger) {
  fireEvent.contextMenu(trigger, {
    button: 2,
    clientX: 48,
    clientY: 32,
  });
}

test("ContextMenu opens on context-menu interaction and restores focus on Escape", async () => {
  const user = userEvent.setup();
  render(createMenu(h(ContextMenuItem, null, "Edit")));

  const trigger = screen.getByRole("button", { name: "Context target" });
  act(() => trigger.focus());
  openContextMenu(trigger);

  const menu = await screen.findByRole("menu");
  assert.equal(trigger.getAttribute("data-state"), "open");
  assert.equal(menu.getAttribute("data-slot"), "context-menu-content");
  assert.equal(menu.parentElement.parentElement, document.body);
  screen.getByRole("menuitem", { name: "Edit" });

  await user.keyboard("{Escape}");
  await waitFor(() => {
    assert.equal(screen.queryByRole("menu"), null);
    assert.equal(trigger.getAttribute("data-state"), "closed");
    assert.equal(document.activeElement, trigger);
  });
});

test("ContextMenu checkbox items toggle and keep the menu open", async () => {
  const user = userEvent.setup();

  function CheckboxMenu() {
    const [checked, setChecked] = React.useState(false);
    return createMenu(
      h(ContextMenuCheckboxItem, { checked, onCheckedChange: setChecked }, "Show grid"),
    );
  }

  render(h(CheckboxMenu));
  openContextMenu(screen.getByRole("button", { name: "Context target" }));
  const checkbox = await screen.findByRole("menuitemcheckbox", {
    name: "Show grid",
  });

  assert.equal(checkbox.getAttribute("aria-checked"), "false");
  await user.click(checkbox);
  await waitFor(() => {
    assert.equal(
      screen.getByRole("menuitemcheckbox", { name: "Show grid" }).getAttribute("aria-checked"),
      "true",
    );
    assert.ok(screen.getByRole("menu"));
  });
});

test("ContextMenu radio items select one option and close the menu", async () => {
  const user = userEvent.setup();

  function RadioMenu() {
    const [value, setValue] = React.useState("name");
    return createMenu(
      h(
        ContextMenuRadioGroup,
        { onValueChange: setValue, value },
        h(ContextMenuRadioItem, { value: "name" }, "Name"),
        h(ContextMenuRadioItem, { value: "date" }, "Date"),
      ),
    );
  }

  render(h(RadioMenu));
  const trigger = screen.getByRole("button", { name: "Context target" });
  openContextMenu(trigger);
  await user.click(await screen.findByRole("menuitemradio", { name: "Date" }));

  await waitFor(() => assert.equal(screen.queryByRole("menu"), null));
  openContextMenu(trigger);
  assert.equal(
    (await screen.findByRole("menuitemradio", { name: "Date" })).getAttribute(
      "aria-checked",
    ),
    "true",
  );
});

test("ContextMenu submenu supports keyboard navigation", async () => {
  const user = userEvent.setup();
  render(
    createMenu(
      h(
        React.Fragment,
        null,
        h(ContextMenuItem, null, "Rename"),
        h(
          ContextMenuSub,
          null,
          h(ContextMenuSubTrigger, null, "Move to"),
          h(
            ContextMenuSubContent,
            null,
            h(ContextMenuItem, null, "Archive"),
          ),
        ),
      ),
    ),
  );

  openContextMenu(screen.getByRole("button", { name: "Context target" }));
  const submenuTrigger = await screen.findByRole("menuitem", { name: "Move to" });
  act(() => submenuTrigger.focus());
  await user.keyboard("{ArrowRight}");

  const submenuItem = await screen.findByRole("menuitem", { name: "Archive" });
  assert.equal(document.activeElement, submenuItem);
});

test("ContextMenu item exposes destructive variant and forwards positioning props", async () => {
  render(
    createMenu(
      h(ContextMenuItem, { variant: "destructive" }, "Delete"),
      {},
      { side: "top", align: "end", sideOffset: 12 },
    ),
  );

  openContextMenu(screen.getByRole("button", { name: "Context target" }));
  const menu = await screen.findByRole("menu");
  const item = screen.getByRole("menuitem", { name: "Delete" });

  assert.equal(menu.getAttribute("data-side"), "top");
  assert.equal(menu.getAttribute("data-align"), "end");
  assert.equal(item.getAttribute("data-variant"), "destructive");
  assert.ok(item.className.includes("text-glossy-danger"));
});

