"use client";

import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ComponentPropsWithoutRef, ForwardedRef } from "react";
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react";
import { Button, type ButtonProps } from "../button/index.js";

const EMPTY_PLUGINS: NonNullable<Parameters<typeof useEmblaCarousel>[1]> = [];

export type CarouselApi = NonNullable<UseEmblaCarouselType[1]>;
export type CarouselOptions = NonNullable<
  Parameters<typeof useEmblaCarousel>[0]
>;
export type CarouselPlugin = NonNullable<
  Parameters<typeof useEmblaCarousel>[1]
>[number];
export type CarouselOrientation = "horizontal" | "vertical";

export type CarouselProps = ComponentPropsWithoutRef<"div"> & {
  orientation?: CarouselOrientation;
  opts?: CarouselOptions;
  plugins?: CarouselPlugin[];
  setApi?: (api: CarouselApi | undefined) => void;
};

export type CarouselContentProps = ComponentPropsWithoutRef<"div"> & {
  viewportClassName?: string;
};
export type CarouselItemProps = ComponentPropsWithoutRef<"div">;
export type CarouselPreviousProps = ButtonProps;
export type CarouselNextProps = ButtonProps;

type CarouselContextValue = {
  api: CarouselApi | undefined;
  canScrollNext: boolean;
  canScrollPrev: boolean;
  orientation: CarouselOrientation;
  viewportRef: UseEmblaCarouselType[0];
};

const CarouselContext = createContext<CarouselContextValue | null>(null);

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

function useCarouselContext() {
  const context = useContext(CarouselContext);
  if (!context) {
    throw new Error(
      "Carousel parts must be rendered inside a Carousel component.",
    );
  }
  return context;
}

function assignRef<T>(ref: ForwardedRef<T>, value: T | null) {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

const contentClasses: Record<CarouselOrientation, string> = {
  horizontal: "flex touch-pan-y -ms-glossy-4",
  vertical: "flex h-full flex-col touch-pan-x -mt-glossy-4",
};

const itemClasses: Record<CarouselOrientation, string> = {
  horizontal: "min-w-0 shrink-0 grow-0 basis-full ps-glossy-4",
  vertical: "min-h-0 shrink-0 grow-0 basis-full pt-glossy-4",
};

function controlPositionClasses(
  direction: "previous" | "next",
  orientation: CarouselOrientation,
) {
  if (orientation === "vertical") {
    return joinClasses(
      "absolute start-1/2 -translate-x-1/2",
      direction === "previous" ? "top-glossy-3" : "bottom-glossy-3",
    );
  }

  return joinClasses(
    "absolute top-1/2 -translate-y-1/2",
    direction === "previous" ? "start-glossy-3" : "end-glossy-3",
  );
}

function CarouselArrow({
  direction,
  orientation,
}: {
  direction: "previous" | "next";
  orientation: CarouselOrientation;
}) {
  const rotationClass =
    orientation === "vertical"
      ? direction === "previous"
        ? "-rotate-90"
        : "rotate-90"
      : direction === "previous"
        ? "rotate-180 rtl:rotate-0"
        : "rtl:rotate-180";

  return (
    <svg
      aria-hidden="true"
      className={joinClasses("size-4", rotationClass)}
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        d="m6 3.5 4.5 4.5L6 12.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export const Carousel = forwardRef<HTMLDivElement, CarouselProps>(
  function Carousel(
    {
      "aria-label": ariaLabel = "Carousel",
      "aria-roledescription": ariaRoleDescription = "carousel",
      className,
      children,
      dir,
      orientation = "horizontal",
      opts,
      plugins = EMPTY_PLUGINS,
      role,
      setApi,
      ...props
    },
    ref,
  ) {
    const axis: "x" | "y" = orientation === "horizontal" ? "x" : "y";
    const emblaOptions = useMemo(
      () => ({
        align: "start" as const,
        ...opts,
        axis,
        direction: opts?.direction ?? (dir === "rtl" ? "rtl" : "ltr"),
      }),
      [axis, dir, opts],
    );
    const [viewportRef, api] = useEmblaCarousel(emblaOptions, plugins);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

    const updateScrollState = useCallback((emblaApi: CarouselApi) => {
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
    }, []);

    useEffect(() => {
      if (!api) return;

      updateScrollState(api);
      api.on("select", updateScrollState);
      api.on("reInit", updateScrollState);

      return () => {
        api.off("select", updateScrollState);
        api.off("reInit", updateScrollState);
      };
    }, [api, updateScrollState]);

    useEffect(() => {
      setApi?.(api);
      return () => setApi?.(undefined);
    }, [api, setApi]);

    const contextValue = useMemo(
      () => ({
        api,
        canScrollNext,
        canScrollPrev,
        orientation,
        viewportRef,
      }),
      [api, canScrollNext, canScrollPrev, orientation, viewportRef],
    );

    return (
      <CarouselContext.Provider value={contextValue}>
        <div
          {...props}
          ref={ref}
          aria-label={ariaLabel}
          aria-roledescription={ariaRoleDescription}
          className={joinClasses("relative w-full", className)}
          data-orientation={orientation}
          data-slot="carousel"
          dir={dir}
          role={role ?? "region"}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  },
);

export const CarouselContent = forwardRef<
  HTMLDivElement,
  CarouselContentProps
>(function CarouselContent(
  { children, className, viewportClassName, ...props },
  ref,
) {
  const { orientation, viewportRef } = useCarouselContext();
  const setViewportRef = useCallback(
    (node: HTMLDivElement | null) => {
      viewportRef(node);
      assignRef(ref, node);
    },
    [ref, viewportRef],
  );

  return (
    <div
      {...props}
      ref={setViewportRef}
      className={joinClasses("overflow-hidden", viewportClassName)}
      data-orientation={orientation}
      data-slot="carousel-content"
    >
      <div
        className={joinClasses(contentClasses[orientation], className)}
        data-slot="carousel-container"
      >
        {children}
      </div>
    </div>
  );
});

export const CarouselItem = forwardRef<HTMLDivElement, CarouselItemProps>(
  function CarouselItem(
    {
      "aria-roledescription": ariaRoleDescription = "slide",
      className,
      role,
      ...props
    },
    ref,
  ) {
    const { orientation } = useCarouselContext();

    return (
      <div
        {...props}
        ref={ref}
        aria-roledescription={ariaRoleDescription}
        className={joinClasses(itemClasses[orientation], className)}
        data-orientation={orientation}
        data-slot="carousel-item"
        role={role ?? "group"}
      />
    );
  },
);

export function CarouselPrevious({
  "aria-label": ariaLabel = "Previous slide",
  children,
  className,
  disabled,
  onClick,
  size = "sm",
  type = "button",
  variant = "glass",
  ...props
}: CarouselPreviousProps) {
  const { api, canScrollPrev, orientation } = useCarouselContext();

  return (
    <Button
      {...props}
      aria-label={ariaLabel}
      className={joinClasses(
        controlPositionClasses("previous", orientation),
        "z-10 size-9 px-0 py-0",
        className,
      )}
      data-slot="carousel-previous"
      disabled={disabled ?? !canScrollPrev}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) api?.scrollPrev();
      }}
      size={size}
      type={type}
      variant={variant}
    >
      {children ?? (
        <CarouselArrow direction="previous" orientation={orientation} />
      )}
    </Button>
  );
}

export function CarouselNext({
  "aria-label": ariaLabel = "Next slide",
  children,
  className,
  disabled,
  onClick,
  size = "sm",
  type = "button",
  variant = "glass",
  ...props
}: CarouselNextProps) {
  const { api, canScrollNext, orientation } = useCarouselContext();

  return (
    <Button
      {...props}
      aria-label={ariaLabel}
      className={joinClasses(
        controlPositionClasses("next", orientation),
        "z-10 size-9 px-0 py-0",
        className,
      )}
      data-slot="carousel-next"
      disabled={disabled ?? !canScrollNext}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) api?.scrollNext();
      }}
      size={size}
      type={type}
      variant={variant}
    >
      {children ?? <CarouselArrow direction="next" orientation={orientation} />}
    </Button>
  );
}
