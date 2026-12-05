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
globalThis.ResizeObserver = class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
};
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { cleanup, render, screen, waitFor } = await import(
  "@testing-library/react"
);
const userEvent = (await import("@testing-library/user-event")).default;
const { toast, Toaster } = await import("../dist/index.js");

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

test("toast.add renders a typed notification and close dismisses it", async () => {
  const user = userEvent.setup();
  render(React.createElement(Toaster, { timeout: 0 }));

  await React.act(async () => {
    toast.add({
      description: "Your changes are ready.",
      id: "toast-basic-test",
      title: "Changes saved",
      type: "success",
    });
  });

  const notification = await screen.findByText("Changes saved");
  assert.equal(notification.closest("[data-slot='toast']").dataset.type, "success");
  assert.ok(screen.getByText("Your changes are ready."));

  await user.click(document.querySelector("[data-slot='toast-close']"));
  await waitFor(() => {
    assert.equal(screen.queryByText("Changes saved"), null);
  });
});

test("toast actions invoke their handler", async () => {
  const user = userEvent.setup();
  let actionCount = 0;
  render(React.createElement(Toaster, { timeout: 0 }));

  await React.act(async () => {
    toast.add({
      actionProps: {
        children: "Undo",
        onClick: () => {
          actionCount += 1;
        },
      },
      id: "toast-action-test",
      title: "Item archived",
    });
  });

  await user.click(screen.getByRole("button", { name: "Undo" }));
  assert.equal(actionCount, 1);
});

test(
  "toast.promise updates success and error states and preserves the promise result",
  async () => {
    render(React.createElement(Toaster, { timeout: 0 }));
    let resultPromise;

    await React.act(async () => {
    resultPromise = toast.promise(Promise.resolve("complete"), {
      error: "Could not save.",
      loading: "Saving...",
      success: (value) => `Saved ${value}.`,
    });
    });

    await waitFor(() => {
    assert.ok(screen.getByText("Saved complete."));
    });
    assert.equal(await resultPromise, "complete");

    let rejectFailure;
    const pendingFailure = new Promise((_, reject) => {
    rejectFailure = reject;
    });
    let failure;
    let rejection;
    await React.act(async () => {
    failure = toast.promise(pendingFailure, {
      error: "Save failed.",
      loading: "Saving again...",
      success: "Saved.",
    });
    rejection = assert.rejects(failure, /network/);
    });

    await React.act(async () => {
    rejectFailure(new Error("network"));
    });
    await rejection;
    await waitFor(() => {
    assert.ok(screen.getByText("Save failed."));
    });
  },
);
