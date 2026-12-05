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
  "Node",
  "MutationObserver",
  "Event",
  "MouseEvent",
  "KeyboardEvent",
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
const {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} = await import("../dist/index.js");

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
  delete navigator.clipboard;
});

const h = React.createElement;

test("CodeBlock composes its header, content, and footer with forwarded props and ref", () => {
  const ref = React.createRef();
  render(
    h(
      CodeBlock,
      { "aria-label": "Example source", ref, size: "sm", variant: "destructive" },
      h(
        CodeBlockHeader,
        null,
        h(CodeBlockTitle, null, "src/example.ts"),
        h(CodeBlockActions, null, h("span", null, "TS")),
      ),
      h(CodeBlockContent, null, "const answer = 42;"),
      h(CodeBlockFooter, null, "TypeScript"),
    ),
  );

  const block = screen.getByRole("group", { name: "Example source" });
  assert.equal(ref.current, block);
  assert.equal(block.getAttribute("data-size"), "sm");
  assert.equal(block.getAttribute("data-variant"), "destructive");
  assert.equal(screen.getByText("src/example.ts") !== null, true);
  assert.equal(screen.getByText("const answer = 42;") !== null, true);
  assert.equal(screen.getByText("TypeScript") !== null, true);
  assert.equal(screen.getByRole("code").parentElement.dir, "ltr");
  assert.equal(screen.getByRole("code").parentElement.tabIndex, 0);
});

test("CodeBlockContent numbers lines from startLine without numbering a final newline", () => {
  render(
    h(CodeBlockContent, { lineNumbers: true, startLine: 18 }, "first\nsecond\n"),
  );

  const numberedLines = document.querySelectorAll(
    '[data-slot="code-block-numbered-line"]',
  );
  assert.equal(numberedLines.length, 2);
  assert.equal(numberedLines[0].textContent, "18first");
  assert.equal(numberedLines[1].textContent, "19second");
  assert.equal(numberedLines[0].firstElementChild.getAttribute("aria-hidden"), "true");
});

test("CodeBlockContent supports wrapping and marked diff lines", () => {
  render(
    h(
      CodeBlockContent,
      { wrap: true },
      h(
        React.Fragment,
        null,
        h(CodeBlockLine, { variant: "removed" }, "const oldValue = 1;"),
        h(CodeBlockLine, { variant: "added" }, "const newValue = 2;"),
        h(CodeBlockLine, { variant: "highlighted" }, "return newValue;"),
      ),
    ),
  );

  const content = screen.getByRole("code").parentElement;
  assert.match(content.className, /whitespace-pre-wrap/);
  assert.equal(screen.getByText("−").getAttribute("aria-hidden"), "true");
  assert.equal(screen.getByText("+").getAttribute("aria-hidden"), "true");
  assert.equal(screen.getByText(/Removed line/).className, "sr-only");
  assert.equal(screen.getByText(/Added line/).className, "sr-only");
  assert.equal(document.querySelector('[data-variant="highlighted"]') !== null, true);
});

test("CodeBlockCopyButton copies its explicit value and announces success", async () => {
  let copiedValue = null;
  let copyCallbackCount = 0;
  const ref = React.createRef();
  const user = userEvent.setup();
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: {
      writeText: async (value) => {
        copiedValue = value;
      },
    },
  });

  render(
    h(CodeBlockCopyButton, {
      onCopy: () => copyCallbackCount++,
      ref,
      value: "line one\nline two\n",
    }),
  );
  const button = screen.getByRole("button", { name: "Copy code" });
  assert.equal(ref.current, button);
  await user.click(button);

  assert.equal(copiedValue, "line one\nline two\n");
  assert.equal(copyCallbackCount, 1);
  assert.equal(await screen.findByRole("status").then((status) => status.textContent), "Copied.");
  assert.equal(screen.getByRole("button", { name: "Copied" }).textContent, "Copied");
});

test("CodeBlockCopyButton reports clipboard failures and allows retry", async () => {
  const errors = [];
  const user = userEvent.setup();
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: {
      writeText: async () => {
        throw new Error("Permission denied");
      },
    },
  });

  render(
    h(CodeBlockCopyButton, {
      onCopyError: (error) => errors.push(error.message),
      value: "copy me",
    }),
  );
  await user.click(screen.getByRole("button", { name: "Copy code" }));

  assert.equal(await screen.findByRole("status").then((status) => status.textContent), "Permission denied");
  assert.deepEqual(errors, ["Permission denied"]);
  assert.equal(screen.getByRole("button", { name: "Copy code" }).disabled, false);
});

test("CodeBlockCopyButton gives feedback when clipboard access is unavailable", async () => {
  const errors = [];
  const user = userEvent.setup();
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: undefined,
  });

  render(
    h(CodeBlockCopyButton, {
      onCopyError: (error) => errors.push(error.message),
      value: "copy me",
    }),
  );
  await user.click(screen.getByRole("button", { name: "Copy code" }));

  assert.equal(
    await screen.findByRole("status").then((status) => status.textContent),
    "Clipboard access is unavailable.",
  );
  assert.deepEqual(errors, ["Clipboard access is unavailable."]);
});
