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
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { act, cleanup, render, screen, waitFor } = await import(
  "@testing-library/react"
);
const userEvent = (await import("@testing-library/user-event")).default;
const {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} = await import("../dist/index.js");

const h = React.createElement;

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

function createMenubar(children, rootProps = {}) {
  return h(
    Menubar,
    { "aria-label": "Document actions", ...rootProps },
    h(
      MenubarMenu,
      { value: "file" },
      h(MenubarTrigger, null, "File"),
      h(MenubarContent, null, children),
    ),
    h(
      MenubarMenu,
      { value: "edit" },
      h(MenubarTrigger, null, "Edit"),
      h(
        MenubarContent,
        null,
        h(MenubarItem, null, "Undo"),
        h(MenubarItem, null, "Redo"),
      ),
    ),
  );
}

test("Menubar opens a menu and restores focus after Escape", async () => {
  const user = userEvent.setup();
  render(createMenubar(h(MenubarItem, null, "New document")));

  const menubar = screen.getByRole("menubar", { name: "Document actions" });
  const fileTrigger = screen.getByRole("menuitem", { name: "File" });
  assert.equal(menubar.getAttribute("data-slot"), "menubar");

  await user.click(fileTrigger);
  screen.getByRole("menuitem", { name: "New document" });
  await user.keyboard("{Escape}");

  await waitFor(() => {
    assert.equal(screen.queryByRole("menu"), null);
    assert.equal(document.activeElement, fileTrigger);
  });
});

test("Menubar moves between top-level menus with arrow keys", async () => {
  const user = userEvent.setup();
  render(createMenubar(h(MenubarItem, null, "New document")));

  await user.tab();
  const fileTrigger = screen.getByRole("menuitem", { name: "File" });
  const editTrigger = screen.getByRole("menuitem", { name: "Edit" });
  assert.equal(document.activeElement, fileTrigger);

  await user.keyboard("{ArrowRight}");
  assert.equal(document.activeElement, editTrigger);
  await user.keyboard("{ArrowLeft}");
  assert.equal(document.activeElement, fileTrigger);
});

test("Menubar supports controlled open-menu state", async () => {
  const user = userEvent.setup();

  function ControlledMenubar() {
    const [value, setValue] = React.useState("");

    return h(
      React.Fragment,
      null,
      h(
        "button",
        { onClick: () => setValue("edit"), type: "button" },
        "Open Edit menu",
      ),
      createMenubar(h(MenubarItem, null, "New document"), {
        onValueChange: setValue,
        value,
      }),
    );
  }

  render(h(ControlledMenubar));
  await user.click(screen.getByRole("button", { name: "Open Edit menu" }));

  screen.getByRole("menuitem", { name: "Undo" });
  assert.equal(screen.queryByRole("menuitem", { name: "New document" }), null);
});

test("Menubar checkbox items update and keep the menu open", async () => {
  const user = userEvent.setup();

  function CheckboxMenubar() {
    const [checked, setChecked] = React.useState(false);

    return createMenubar(
      h(
        MenubarCheckboxItem,
        { checked, onCheckedChange: setChecked },
        "Show toolbar",
      ),
    );
  }

  render(h(CheckboxMenubar));
  await user.click(screen.getByRole("menuitem", { name: "File" }));

  const checkbox = screen.getByRole("menuitemcheckbox", {
    name: "Show toolbar",
  });
  assert.equal(checkbox.getAttribute("aria-checked"), "false");
  await user.click(checkbox);

  await waitFor(() => {
    assert.equal(
      screen
        .getByRole("menuitemcheckbox", { name: "Show toolbar" })
        .getAttribute("aria-checked"),
      "true",
    );
    assert.ok(screen.getByRole("menu"));
  });
});

test("Menubar radio items update the selected value", async () => {
  const user = userEvent.setup();

  function RadioMenubar() {
    const [value, setValue] = React.useState("comfortable");

    return h(
      React.Fragment,
      null,
      createMenubar(
        h(
          MenubarRadioGroup,
          { onValueChange: setValue, value },
          h(MenubarRadioItem, { value: "comfortable" }, "Comfortable"),
          h(MenubarRadioItem, { value: "compact" }, "Compact"),
        ),
      ),
      h("p", { role: "status" }, `Density: ${value}`),
    );
  }

  render(h(RadioMenubar));
  await user.click(screen.getByRole("menuitem", { name: "File" }));
  await user.click(screen.getByRole("menuitemradio", { name: "Compact" }));

  assert.equal(screen.getByRole("status").textContent, "Density: compact");
});

test("Menubar submenu opens and closes with RTL-aware arrow keys", async () => {
  const user = userEvent.setup();
  render(
    createMenubar(
      h(
        MenubarSub,
        null,
        h(MenubarSubTrigger, null, "Share"),
        h(
          MenubarSubContent,
          null,
          h(MenubarItem, null, "Copy link"),
        ),
      ),
      { dir: "rtl" },
    ),
  );

  await user.click(screen.getByRole("menuitem", { name: "File" }));
  const submenuTrigger = screen.getByRole("menuitem", { name: "Share" });
  act(() => submenuTrigger.focus());
  await user.keyboard("{ArrowLeft}");

  const submenuItem = screen.getByRole("menuitem", { name: "Copy link" });
  assert.equal(document.activeElement, submenuItem);

  await user.keyboard("{ArrowRight}");
  await waitFor(() => {
    assert.equal(
      screen.queryByRole("menuitem", { name: "Copy link" }),
      null,
    );
    assert.equal(document.activeElement, submenuTrigger);
  });
});
