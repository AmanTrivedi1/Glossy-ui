import assert from "node:assert/strict";
import test, { afterEach } from "node:test";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  pretendToBeVisual: true,
  url: "http://localhost",
});

dom.window.matchMedia = (media) => ({
  matches: false,
  media,
  onchange: null,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent() {
    return false;
  },
});

for (const key of [
  "window",
  "document",
  "HTMLElement",
  "Element",
  "Node",
  "MutationObserver",
  "getComputedStyle",
  "Event",
  "CustomEvent",
  "MouseEvent",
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
globalThis.IntersectionObserver = class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
};
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { act, cleanup, render, screen, waitFor } = await import(
  "@testing-library/react"
);
const userEvent = (await import("@testing-library/user-event")).default;
const {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} = await import("../dist/index.js");

const h = React.createElement;

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

function createCarousel(props = {}, slideCount = 3, controls = true) {
  return h(
    Carousel,
    props,
    h(
      CarouselContent,
      null,
      ...Array.from({ length: slideCount }, (_, index) =>
        h(CarouselItem, { key: index }, `Slide ${index + 1}`),
      ),
    ),
    controls ? h(CarouselPrevious) : null,
    controls ? h(CarouselNext) : null,
  );
}

test("Carousel exposes a labelled region, slide groups, and navigation buttons", () => {
  render(createCarousel({ "aria-label": "Featured projects" }));

  const carousel = screen.getByRole("region", { name: "Featured projects" });
  assert.equal(carousel.getAttribute("aria-roledescription"), "carousel");
  assert.equal(
    carousel.querySelectorAll('[data-slot="carousel-item"]').length,
    3,
  );
  assert.equal(
    carousel.querySelectorAll('[aria-roledescription="slide"]').length,
    3,
  );
  assert.ok(screen.getByRole("button", { name: "Previous slide" }));
  assert.ok(screen.getByRole("button", { name: "Next slide" }));
});

test("Carousel applies orientation to layout and exposes its Embla API", async () => {
  let carouselApi;
  render(
    createCarousel({
      orientation: "vertical",
      setApi: (api) => {
        carouselApi = api;
      },
    }),
  );

  const carousel = screen.getByRole("region", { name: "Carousel" });
  assert.equal(carousel.getAttribute("data-orientation"), "vertical");
  assert.equal(
    carousel.querySelector('[data-slot="carousel-container"]').className.includes(
      "flex-col",
    ),
    true,
  );

  await waitFor(() => assert.ok(carouselApi));
  assert.equal(typeof carouselApi.scrollNext, "function");
  assert.equal(carouselApi.slideNodes().length, 3);
});

test("Carousel disables controls when the Embla API cannot scroll", async () => {
  render(createCarousel({}, 1));

  await waitFor(() => {
    assert.equal(screen.getByRole("button", { name: "Previous slide" }).disabled, true);
    assert.equal(screen.getByRole("button", { name: "Next slide" }).disabled, true);
  });
});

test("Carousel controls call the API and respect prevented clicks", async () => {
  const user = userEvent.setup();
  let nextCalls = 0;
  let previousCalls = 0;

  render(
    h(
      Carousel,
      {
        setApi: (api) => {
          if (!api) return;
          api.scrollNext = () => {
            nextCalls += 1;
          };
          api.scrollPrev = () => {
            previousCalls += 1;
          };
        },
      },
      h(
        CarouselContent,
        null,
        h(CarouselItem, null, "Slide 1"),
        h(CarouselItem, null, "Slide 2"),
      ),
      h(CarouselPrevious, { disabled: false }),
      h(CarouselNext, {
        disabled: false,
        onClick: (event) => event.preventDefault(),
      }),
    ),
  );

  await waitFor(() => assert.ok(screen.getByRole("button", { name: "Next slide" })));
  await user.click(screen.getByRole("button", { name: "Previous slide" }));
  await user.click(screen.getByRole("button", { name: "Next slide" }));

  assert.equal(previousCalls, 1);
  assert.equal(nextCalls, 0);
});

test("Carousel returns undefined through setApi after unmount", async () => {
  const apiChanges = [];
  const { unmount } = render(
    createCarousel({ setApi: (api) => apiChanges.push(api) }, 2, false),
  );

  await waitFor(() => assert.ok(apiChanges.some(Boolean)));
  await act(async () => unmount());

  assert.equal(apiChanges.at(-1), undefined);
});
