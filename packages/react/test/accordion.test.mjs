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
const { cleanup, render, screen, waitFor } = await import(
  "@testing-library/react"
);
const userEvent = (await import("@testing-library/user-event")).default;
const {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} = await import("../dist/index.js");

const h = React.createElement;

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

function accordionItem(value, title, content, itemProps = {}) {
  return h(
    AccordionItem,
    { key: value, value, ...itemProps },
    h(AccordionHeader, null, h(AccordionTrigger, null, title)),
    h(AccordionContent, null, content),
  );
}

function createAccordion(items, props = {}) {
  return h(Accordion, { type: "single", ...props }, items);
}

test("single Accordion opens items with accessible control and content relationships", async () => {
  const user = userEvent.setup();
  render(
    createAccordion([
      accordionItem("shipping", "Shipping", "Ships in two business days."),
    ]),
  );

  const trigger = screen.getByRole("button", { name: "Shipping" });
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  assert.equal(screen.queryByText("Ships in two business days."), null);

  await user.click(trigger);

  const content = screen.getByRole("region", {
    name: "Shipping",
  });
  assert.equal(trigger.getAttribute("aria-expanded"), "true");
  assert.equal(trigger.getAttribute("aria-controls"), content.id);
  assert.equal(content.dataset.state, "open");
});

test("defaultValue opens an item and collapsible allows it to close", async () => {
  const user = userEvent.setup();
  render(
    createAccordion(
      [
        accordionItem("returns", "Returns", "Returns accepted within 30 days."),
      ],
      { defaultValue: "returns", collapsible: true },
    ),
  );

  const trigger = screen.getByRole("button", { name: "Returns" });
  assert.equal(trigger.getAttribute("aria-expanded"), "true");
  screen.getByText("Returns accepted within 30 days.");

  await user.click(trigger);
  await waitFor(() => assert.equal(trigger.getAttribute("aria-expanded"), "false"));
});

test("single mode closes the previously open item", async () => {
  const user = userEvent.setup();
  render(
    createAccordion([
      accordionItem("shipping", "Shipping", "Shipping details."),
      accordionItem("billing", "Billing", "Billing details."),
    ]),
  );

  await user.click(screen.getByRole("button", { name: "Shipping" }));
  await user.click(screen.getByRole("button", { name: "Billing" }));

  assert.equal(
    screen.getByRole("button", { name: "Shipping" }).getAttribute("aria-expanded"),
    "false",
  );
  assert.equal(
    screen.getByRole("button", { name: "Billing" }).getAttribute("aria-expanded"),
    "true",
  );
});

test("single mode does not close an open item unless collapsible is enabled", async () => {
  const user = userEvent.setup();
  render(
    createAccordion(
      [accordionItem("account", "Account", "Account details.")],
      { defaultValue: "account" },
    ),
  );

  const trigger = screen.getByRole("button", { name: "Account" });
  await user.click(trigger);
  assert.equal(trigger.getAttribute("aria-expanded"), "true");
});

test("multiple mode opens and closes items independently", async () => {
  const user = userEvent.setup();
  render(
    createAccordion(
      [
        accordionItem("email", "Email alerts", "Weekly email summary."),
        accordionItem("push", "Push alerts", "Mobile push summary."),
      ],
      { type: "multiple" },
    ),
  );

  const emailTrigger = screen.getByRole("button", { name: "Email alerts" });
  const pushTrigger = screen.getByRole("button", { name: "Push alerts" });
  await user.click(emailTrigger);
  await user.click(pushTrigger);
  assert.equal(emailTrigger.getAttribute("aria-expanded"), "true");
  assert.equal(pushTrigger.getAttribute("aria-expanded"), "true");

  await user.click(emailTrigger);
  assert.equal(emailTrigger.getAttribute("aria-expanded"), "false");
  assert.equal(pushTrigger.getAttribute("aria-expanded"), "true");
});

test("controlled Accordion reports values without taking ownership", async () => {
  const user = userEvent.setup();
  const onValueChange = [];
  const items = [accordionItem("plan", "Plan details", "Plan information.")];
  const view = render(
    createAccordion(items, {
      value: "",
      onValueChange: (value) => onValueChange.push(value),
    }),
  );

  const trigger = screen.getByRole("button", { name: "Plan details" });
  await user.click(trigger);
  assert.deepEqual(onValueChange, ["plan"]);
  assert.equal(trigger.getAttribute("aria-expanded"), "false");

  view.rerender(
    createAccordion(items, {
      value: "plan",
      onValueChange: (value) => onValueChange.push(value),
    }),
  );
  assert.equal(trigger.getAttribute("aria-expanded"), "true");
});

test("disabled items cannot be activated and are marked disabled", async () => {
  const user = userEvent.setup();
  render(
    createAccordion([
      accordionItem(
        "archived",
        "Archived plans",
        "Archived plan details.",
        { disabled: true },
      ),
    ]),
  );

  const trigger = screen.getByRole("button", { name: "Archived plans" });
  assert.equal(trigger.disabled, true);
  await user.click(trigger);
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  assert.equal(screen.queryByText("Archived plan details."), null);
});

test("ArrowDown moves focus to the next trigger and Home returns to the first", async () => {
  const user = userEvent.setup();
  render(
    createAccordion([
      accordionItem("one", "First section", "First content."),
      accordionItem("two", "Second section", "Second content."),
      accordionItem("three", "Third section", "Third content."),
    ]),
  );

  const first = screen.getByRole("button", { name: "First section" });
  const second = screen.getByRole("button", { name: "Second section" });
  const third = screen.getByRole("button", { name: "Third section" });
  first.focus();
  await user.keyboard("{ArrowDown}");
  assert.equal(document.activeElement, second);
  await user.keyboard("{End}");
  assert.equal(document.activeElement, third);
  await user.keyboard("{Home}");
  assert.equal(document.activeElement, first);
});

test("Accordion forwards direction, classes, and native attributes", () => {
  const { container } = render(
    createAccordion(
      [accordionItem("rtl", "تفاصيل الطلب", "معلومات الطلب.")],
      {
        className: "custom-accordion",
        dir: "rtl",
        "aria-label": "تفاصيل الطلب",
        "data-testid": "order-accordion",
      },
    ),
  );

  const root = container.querySelector('[data-slot="accordion"]');
  const item = container.querySelector('[data-slot="accordion-item"]');
  assert.equal(item.getAttribute("dir"), "rtl");
  assert.equal(root.getAttribute("aria-label"), "تفاصيل الطلب");
  assert.equal(root.dataset.testid, "order-accordion");
  assert.match(root.className, /custom-accordion/);
});
