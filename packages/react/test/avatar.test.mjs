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
  "HTMLImageElement",
  "Element",
  "Node",
  "MutationObserver",
  "getComputedStyle",
  "Event",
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
const { cleanup, fireEvent, render, screen } =
  await import("@testing-library/react");
const {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} = await import("../dist/index.js");

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

const h = React.createElement;

test("Avatar displays its fallback until the image loads", () => {
  render(
    h(
      Avatar,
      null,
      h(AvatarImage, { alt: "Jordan Lee", src: "/jordan-lee.jpg" }),
      h(AvatarFallback, null, "JL"),
    ),
  );

  const image = screen.getByRole("img", { name: "Jordan Lee" });
  const fallback = screen.getByText("JL");
  const avatar = image.parentElement;

  assert.equal(fallback.hidden, false);
  assert.equal(avatar.getAttribute("data-image-status"), "loading");

  fireEvent.load(image);

  assert.equal(fallback.hidden, true);
  assert.equal(avatar.getAttribute("data-image-status"), "loaded");
});

test("Avatar keeps its fallback visible when image loading fails", () => {
  render(
    h(
      Avatar,
      null,
      h(AvatarImage, { alt: "Jordan Lee", src: "/missing.jpg" }),
      h(AvatarFallback, null, "JL"),
    ),
  );

  const image = screen.getByRole("img", { name: "Jordan Lee" });
  const fallback = screen.getByText("JL");

  fireEvent.error(image);

  assert.equal(fallback.hidden, false);
  assert.equal(image.parentElement.getAttribute("data-image-status"), "error");
});

test("Avatar supports fallback-only use and forwards native props", () => {
  render(
    h(
      Avatar,
      { className: "custom-avatar", id: "profile-avatar", size: "lg" },
      h(AvatarFallback, { "data-testid": "avatar-fallback" }, "AC"),
    ),
  );

  const avatar = screen.getByTestId("avatar-fallback").parentElement;
  assert.equal(avatar.id, "profile-avatar");
  assert.match(avatar.className, /custom-avatar/);
  assert.equal(avatar.getAttribute("data-size"), "lg");
  assert.equal(screen.getByText("AC").hidden, false);
});

test("Avatar badges and group counts render with configurable sizes", () => {
  render(
    h(
      AvatarGroup,
      { "aria-label": "Project team", role: "group" },
      h(
        Avatar,
        { size: "sm" },
        h(AvatarFallback, null, "AC"),
        h(AvatarBadge, {
          "aria-label": "Online",
          role: "status",
        }),
      ),
      h(AvatarGroupCount, { size: "sm" }, "+3"),
    ),
  );

  assert.equal(screen.getByRole("group", { name: "Project team" }).dataset.slot, "avatar-group");
  assert.equal(
    screen.getByRole("status", { name: "Online" }).dataset.slot,
    "avatar-badge",
  );
  assert.equal(screen.getByText("+3").getAttribute("data-size"), "sm");
});
