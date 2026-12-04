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
const { cleanup, render, screen } = await import("@testing-library/react");
const userEvent = (await import("@testing-library/user-event")).default;
const {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} = await import("../dist/index.js");

const h = React.createElement;

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

test("Pagination marks the current page and uses ellipses for omitted ranges", () => {
  render(h(Pagination, { totalPages: 40, defaultPage: 20 }));

  assert.equal(
    screen.getByRole("button", { name: "Page 20" }).getAttribute("aria-current"),
    "page",
  );
  assert.equal(screen.getAllByLabelText("More pages").length, 2);
  assert.ok(screen.getByRole("button", { name: "Page 1" }));
  assert.ok(screen.getByRole("button", { name: "Page 40" }));
  assert.equal(screen.getAllByRole("button").length, 7);
});

test("uncontrolled Pagination changes pages from page, previous, and next controls", async () => {
  const user = userEvent.setup();
  const onPageChange = [];
  render(
    h(Pagination, {
      totalPages: 8,
      defaultPage: 3,
      onPageChange: (page) => onPageChange.push(page),
    }),
  );

  await user.click(screen.getByRole("button", { name: "Page 5" }));
  assert.equal(
    screen.getByRole("button", { name: "Page 5" }).getAttribute("aria-current"),
    "page",
  );
  await user.click(screen.getByRole("button", { name: "Go to next page" }));
  await user.click(screen.getByRole("button", { name: "Go to previous page" }));
  assert.deepEqual(onPageChange, [5, 6, 5]);
});

test("page buttons remain keyboard-operable with standard Tab and Enter keys", async () => {
  const user = userEvent.setup();
  render(h(Pagination, { totalPages: 4 }));

  await user.tab();
  assert.equal(document.activeElement, screen.getByRole("button", { name: "Page 1" }));
  await user.tab();
  assert.equal(document.activeElement, screen.getByRole("button", { name: "Page 2" }));
  await user.keyboard("{Enter}");
  assert.equal(
    screen.getByRole("button", { name: "Page 2" }).getAttribute("aria-current"),
    "page",
  );
});

test("controlled Pagination reports changes without changing the displayed page itself", async () => {
  const user = userEvent.setup();
  const onPageChange = [];
  render(
    h(Pagination, {
      page: 4,
      totalPages: 12,
      onPageChange: (page) => onPageChange.push(page),
    }),
  );

  await user.click(screen.getByRole("button", { name: "Page 5" }));
  assert.deepEqual(onPageChange, [5]);
  assert.equal(
    screen.getByRole("button", { name: "Page 4" }).getAttribute("aria-current"),
    "page",
  );
});

test("first and last controls navigate to the boundaries and disable at boundaries", async () => {
  const user = userEvent.setup();
  render(h(Pagination, { totalPages: 6, defaultPage: 1, showFirstLast: true }));

  assert.equal(screen.getByRole("button", { name: "Go to first page" }).disabled, true);
  assert.equal(screen.getByRole("button", { name: "Go to previous page" }).disabled, true);
  await user.click(screen.getByRole("button", { name: "Go to last page" }));
  assert.equal(
    screen.getByRole("button", { name: "Page 6" }).getAttribute("aria-current"),
    "page",
  );
  assert.equal(screen.getByRole("button", { name: "Go to next page" }).disabled, true);
});

test("large page counts render a bounded set of controls", () => {
  render(h(Pagination, { totalPages: 1_000_000, page: 500_000 }));

  assert.equal(screen.getAllByRole("button").length, 7);
  assert.ok(screen.getByRole("button", { name: "Page 1000000" }));
});

test("zero pages disable navigation and render no page-number controls", () => {
  render(h(Pagination, { totalPages: 0 }));

  assert.equal(screen.getByRole("button", { name: "Go to previous page" }).disabled, true);
  assert.equal(screen.getByRole("button", { name: "Go to next page" }).disabled, true);
  assert.equal(screen.queryByRole("button", { name: /^Page / }), null);
});

test("Pagination exposes composable parts within its navigation landmark", async () => {
  const user = userEvent.setup();
  const onPageChange = [];
  render(
    h(
      Pagination,
      {
        totalPages: 3,
        page: 2,
        onPageChange: (page) => onPageChange.push(page),
      },
      h(
        PaginationContent,
        null,
        h(
          PaginationItem,
          null,
          h(PaginationPrevious, null),
        ),
        h(
          PaginationItem,
          null,
          h(PaginationLink, { page: 3 }, "Third"),
        ),
        h(
          PaginationItem,
          null,
          h(PaginationNext, null),
        ),
      ),
    ),
  );

  await user.click(screen.getByRole("button", { name: "Page 3" }));
  assert.deepEqual(onPageChange, [3]);
  assert.ok(screen.getByRole("navigation", { name: "Pagination" }));
});
