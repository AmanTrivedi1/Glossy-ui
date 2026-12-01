"use client";

import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";

export type TooltipProviderProps = ComponentPropsWithoutRef<
  typeof TooltipPrimitive.Provider
>;
export type TooltipProps = ComponentPropsWithoutRef<
  typeof TooltipPrimitive.Root
>;
export type TooltipTriggerProps = ComponentPropsWithoutRef<
  typeof TooltipPrimitive.Trigger
>;
export type TooltipContentProps = ComponentPropsWithoutRef<
  typeof TooltipPrimitive.Content
>;
export type TooltipArrowProps = ComponentPropsWithoutRef<
  typeof TooltipPrimitive.Arrow
>;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

const contentClasses =
  "glossy-glass glossy-tooltip-content z-[130] max-w-xs overflow-visible rounded-glossy-md border border-glossy-glass-border px-glossy-3 py-glossy-2 text-glossy-xs font-medium text-glossy-foreground shadow-glossy-raised outline-none backdrop-blur-glossy-glass";

export function TooltipProvider(props: TooltipProviderProps) {
  return <TooltipPrimitive.Provider {...props} />;
}

export function Tooltip(props: TooltipProps) {
  return <TooltipPrimitive.Root {...props} />;
}

export const TooltipTrigger = forwardRef<
  ComponentRef<typeof TooltipPrimitive.Trigger>,
  TooltipTriggerProps
>(function TooltipTrigger({ className, ...props }, ref) {
  return (
    <TooltipPrimitive.Trigger
      {...props}
      ref={ref}
      className={joinClasses(
        "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus",
        className,
      )}
      data-slot="tooltip-trigger"
    />
  );
});

export const TooltipContent = forwardRef<
  ComponentRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(function TooltipContent(
  {
    align = "center",
    className,
    collisionPadding = 8,
    side = "top",
    sideOffset = 8,
    ...props
  },
  ref,
) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        {...props}
        ref={ref}
        align={align}
        className={joinClasses(contentClasses, className)}
        collisionPadding={collisionPadding}
        data-slot="tooltip-content"
        side={side}
        sideOffset={sideOffset}
      />
    </TooltipPrimitive.Portal>
  );
});

export const TooltipArrow = forwardRef<
  ComponentRef<typeof TooltipPrimitive.Arrow>,
  TooltipArrowProps
>(function TooltipArrow({ className, ...props }, ref) {
  return (
    <TooltipPrimitive.Arrow
      {...props}
      ref={ref}
      className={joinClasses("glossy-tooltip-arrow", className)}
      data-slot="tooltip-arrow"
    />
  );
});
