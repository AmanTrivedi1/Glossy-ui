"use client";

import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";

export type ScrollAreaProps = ComponentPropsWithoutRef<
  typeof ScrollAreaPrimitive.Root
>;
export type ScrollAreaViewportProps = ComponentPropsWithoutRef<
  typeof ScrollAreaPrimitive.Viewport
>;
export type ScrollBarOrientation = "horizontal" | "vertical";
export type ScrollBarProps = Omit<
  ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Scrollbar>,
  "orientation"
> & {
  orientation?: ScrollBarOrientation;
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

const scrollbarOrientationClasses: Record<ScrollBarOrientation, string> = {
  horizontal: "h-2.5 w-full flex-col border-t border-t-transparent p-px",
  vertical: "h-full w-2.5 border-s border-s-transparent p-px",
};

export const ScrollArea = forwardRef<
  ComponentRef<typeof ScrollAreaPrimitive.Root>,
  ScrollAreaProps
>(function ScrollArea({ className, type = "auto", ...props }, ref) {
  return (
    <ScrollAreaPrimitive.Root
      {...props}
      ref={ref}
      type={type}
      className={joinClasses("relative overflow-hidden", className)}
      data-slot="scroll-area"
    />
  );
});

export const ScrollAreaViewport = forwardRef<
  ComponentRef<typeof ScrollAreaPrimitive.Viewport>,
  ScrollAreaViewportProps
>(function ScrollAreaViewport({ className, tabIndex = 0, ...props }, ref) {
  return (
    <ScrollAreaPrimitive.Viewport
      {...props}
      ref={ref}
      tabIndex={tabIndex}
      className={joinClasses(
        "h-full w-full rounded-[inherit] outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-glossy-focus",
        className,
      )}
      data-slot="scroll-area-viewport"
    />
  );
});

export const ScrollBar = forwardRef<
  ComponentRef<typeof ScrollAreaPrimitive.Scrollbar>,
  ScrollBarProps
>(function ScrollBar(
  { className, orientation = "vertical", ...props },
  ref,
) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      {...props}
      ref={ref}
      orientation={orientation}
      className={joinClasses(
        "flex touch-none select-none transition-colors",
        scrollbarOrientationClasses[orientation],
        className,
      )}
      data-slot="scroll-bar"
    >
      <ScrollAreaPrimitive.Thumb className="relative flex-1 rounded-full bg-glossy-foreground/30 hover:bg-glossy-foreground/45" />
    </ScrollAreaPrimitive.Scrollbar>
  );
});
