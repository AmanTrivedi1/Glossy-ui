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
const { act, cleanup, fireEvent, render, screen, waitFor } = await import(
  "@testing-library/react"
);
const userEvent = (await import("@testing-library/user-event")).default;
const {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} = await import("../dist/index.js");

const h = React.createElement;

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

function createMenu(children, rootProps = {}, contentProps = {}) {
  return h(
    DropdownMenu,
    rootProps,
    h(DropdownMenuTrigger, { type: "button" }, "Open menu"),
    h(DropdownMenuContent, contentProps, children),
  );
}

test("DropdownMenu opens with accessible menu semantics and restores focus on Escape", async () => {
  const user = userEvent.setup();
  render(
    createMenu(h(DropdownMenuItem, null, "Edit")),
  );

  const trigger = screen.getByRole("button", { name: "Open menu" });
  await user.click(trigger);

  assert.ok(screen.getByRole("menu"));
  assert.equal(trigger.getAttribute("aria-haspopup"), "menu");
  assert.equal(trigger.getAttribute("aria-expanded"), "true");
  screen.getByRole("menuitem", { name: "Edit" });

  await user.keyboard("{Escape}");

  assert.equal(screen.queryByRole("menu"), null);
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  assert.equal(document.activeElement, trigger);
});

test("DropdownMenu supports defaultOpen state", async () => {
  const user = userEvent.setup();
  render(
    createMenu(h(DropdownMenuItem, null, "Initially open"), {
      defaultOpen: true,
    }),
  );

  assert.ok(screen.getByRole("menu"));
  await user.keyboard("{Escape}");
  assert.equal(screen.queryByRole("menu"), null);
});

test("DropdownMenu supports controlled open state", async () => {
  const user = userEvent.setup();

  function ControlledMenu() {
    const [open, setOpen] = React.useState(false);

    return h(
      React.Fragment,
      null,
      h("button", { onClick: () => setOpen(true), type: "button" }, "Open externally"),
      h(
        DropdownMenu,
        { open, onOpenChange: setOpen },
        h(DropdownMenuTrigger, { type: "button" }, "Controlled trigger"),
        h(
          DropdownMenuContent,
          null,
          h(DropdownMenuItem, null, "Controlled action"),
        ),
      ),
    );
  }

  render(h(ControlledMenu));
  await user.click(screen.getByRole("button", { name: "Open externally" }));
  assert.ok(screen.getByRole("menu"));
  await user.click(screen.getByRole("menuitem", { name: "Controlled action" }));
  assert.equal(screen.queryByRole("menu"), null);
});

test("DropdownMenu closes on outside interaction", async () => {
  const user = userEvent.setup();
  render(
    h(
      React.Fragment,
      null,
      createMenu(h(DropdownMenuItem, null, "Edit")),
      h("button", { type: "button" }, "Outside"),
    ),
  );

  await user.click(screen.getByRole("button", { name: "Open menu" }));
  fireEvent.pointerDown(document.body, { button: 0, pointerType: "mouse" });
  await waitFor(() => assert.equal(screen.queryByRole("menu"), null));
});

test("DropdownMenu supports arrow, Home, End, Enter, and typeahead navigation", async () => {
  const user = userEvent.setup();
  const selected = [];
  render(
    createMenu(
      h(
        React.Fragment,
        null,
        h(DropdownMenuItem, { onSelect: () => selected.push("Edit") }, "Edit"),
        h(DropdownMenuItem, null, "Duplicate"),
        h(DropdownMenuItem, null, "Archive"),
      ),
    ),
  );

  await user.click(screen.getByRole("button", { name: "Open menu" }));
  const edit = screen.getByRole("menuitem", { name: "Edit" });
  const duplicate = screen.getByRole("menuitem", { name: "Duplicate" });
  const archive = screen.getByRole("menuitem", { name: "Archive" });

  await user.keyboard("{End}");
  assert.equal(document.activeElement, archive);
  await user.keyboard("{Home}");
  assert.equal(document.activeElement, edit);
  await user.keyboard("{ArrowDown}");
  assert.equal(document.activeElement, duplicate);
  await user.keyboard("{ArrowUp}");
  assert.equal(document.activeElement, edit);
  await user.keyboard("{Enter}");
  assert.deepEqual(selected, ["Edit"]);
  assert.equal(screen.queryByRole("menu"), null);

  await user.click(screen.getByRole("button", { name: "Open menu" }));
  await user.keyboard("d");
  assert.equal(
    document.activeElement,
    screen.getByRole("menuitem", { name: "Duplicate" }),
  );
});

test("DropdownMenu skips disabled items and prevents their activation", async () => {
  const user = userEvent.setup();
  let disabledSelectionCount = 0;
  render(
    createMenu(
      h(
        React.Fragment,
        null,
        h(DropdownMenuItem, null, "Enabled"),
        h(
          DropdownMenuItem,
          {
            disabled: true,
            onSelect: () => {
              disabledSelectionCount += 1;
            },
          },
          "Unavailable",
        ),
        h(DropdownMenuItem, null, "Another enabled"),
      ),
    ),
  );

  await user.click(screen.getByRole("button", { name: "Open menu" }));
  await user.keyboard("{ArrowDown}");
  await user.keyboard("{ArrowDown}");

  assert.equal(
    document.activeElement,
    screen.getByRole("menuitem", { name: "Another enabled" }),
  );
  await user.click(screen.getByRole("menuitem", { name: "Unavailable" }));
  assert.equal(disabledSelectionCount, 0);
});

test("DropdownMenu checkbox items expose and update their checked state", async () => {
  const user = userEvent.setup();

  function CheckboxMenu() {
    const [checked, setChecked] = React.useState(false);

    return createMenu(
      h(
        DropdownMenuCheckboxItem,
        { checked, onCheckedChange: setChecked },
        "Show toolbar",
      ),
    );
  }

  render(h(CheckboxMenu));

  await user.click(screen.getByRole("button", { name: "Open menu" }));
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
  });
  assert.ok(screen.getByRole("menu"));
});

test("DropdownMenu radio items select one option in a group", async () => {
  const user = userEvent.setup();
  function RadioMenu() {
    const [value, setValue] = React.useState("comfortable");

    return h(
      DropdownMenu,
      null,
      h(DropdownMenuTrigger, { type: "button" }, "Open menu"),
      h(
        DropdownMenuContent,
        null,
        h(
          DropdownMenuRadioGroup,
          { onValueChange: setValue, value },
          h(DropdownMenuRadioItem, { value: "comfortable" }, "Comfortable"),
          h(DropdownMenuRadioItem, { value: "compact" }, "Compact"),
        ),
      ),
    );
  }

  render(h(RadioMenu));
  await user.click(screen.getByRole("button", { name: "Open menu" }));
  await user.click(screen.getByRole("menuitemradio", { name: "Compact" }));

  assert.equal(screen.queryByRole("menu"), null);
  await user.click(screen.getByRole("button", { name: "Open menu" }));
  assert.equal(
    screen
      .getByRole("menuitemradio", { name: "Compact" })
      .getAttribute("aria-checked"),
    "true",
  );
});

test("DropdownMenu submenu opens and closes with directional keys", async () => {
  const user = userEvent.setup();
  render(
    createMenu(
      h(
        DropdownMenuSub,
        null,
        h(DropdownMenuSubTrigger, null, "More actions"),
        h(
          DropdownMenuSubContent,
          null,
          h(DropdownMenuItem, null, "View details"),
        ),
      ),
    ),
  );

  await user.click(screen.getByRole("button", { name: "Open menu" }));
  const submenuTrigger = screen.getByRole("menuitem", {
    name: "More actions",
  });
  act(() => submenuTrigger.focus());
  await user.keyboard("{ArrowRight}");

  const submenuItem = screen.getByRole("menuitem", { name: "View details" });
  assert.equal(document.activeElement, submenuItem);

  await user.keyboard("{ArrowLeft}");
  await waitFor(() => {
    assert.equal(
      screen.queryByRole("menuitem", { name: "View details" }),
      null,
    );
    assert.equal(document.activeElement, submenuTrigger);
  });
});

test("DropdownMenu content is portalled and honors side and alignment props", async () => {
  const user = userEvent.setup();
  render(
    createMenu(
      h(DropdownMenuItem, null, "Edit"),
      {},
      { align: "end", side: "top", sideOffset: 12 },
    ),
  );

  await user.click(screen.getByRole("button", { name: "Open menu" }));
  const menu = screen.getByRole("menu");

  assert.equal(menu.getAttribute("data-side"), "top");
  assert.equal(menu.getAttribute("data-align"), "end");
  assert.equal(menu.getAttribute("data-slot"), "dropdown-menu-content");
  assert.equal(menu.parentElement.parentElement, document.body);
  assert.ok(menu.className.includes("glossy-glass"));
});
