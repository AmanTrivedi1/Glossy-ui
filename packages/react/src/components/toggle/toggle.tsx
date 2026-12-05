"use client";

import * as TogglePrimitive from "@radix-ui/react-toggle";
import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";

export type ToggleVariant = "default" | "outline";
export type ToggleSize = "sm" | "md" | "lg";
export type ToggleProps = ComponentPropsWithoutRef<
  typeof TogglePrimitive.Root
> & {
  variant?: ToggleVariant;
  size?: ToggleSize;
};

const variantClasses: Record<ToggleVariant, string> = {
  default: "border-transparent",
  outline: "border-glossy-border shadow-glossy-sm",
};

const sizeClasses: Record<ToggleSize, string> = {
  sm: "min-h-8 min-w-8 px-glossy-2 text-glossy-xs",
  md: "min-h-9 min-w-9 px-glossy-3 text-glossy-sm",
  lg: "min-h-10 min-w-10 px-glossy-4 text-glossy-base",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export function getToggleClassName(
  variant: ToggleVariant,
  size: ToggleSize,
  className?: string,
): string {
  return joinClasses(
    "inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-glossy-2 rounded-glossy-md border text-glossy-foreground/70 transition-colors hover:bg-glossy-surface-raised hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus data-[state=on]:bg-glossy-surface-raised data-[state=on]:text-glossy-foreground data-[state=on]:shadow-glossy-sm disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  function Toggle(
    { className, size = "md", variant = "default", ...props },
    ref,
  ) {
    return (
      <TogglePrimitive.Root
        {...props}
        ref={ref}
        className={getToggleClassName(variant, size, className)}
        data-size={size}
        data-slot="toggle"
        data-variant={variant}
      />
    );
  },
);

Toggle.displayName = "Toggle";
