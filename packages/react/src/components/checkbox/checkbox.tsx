"use client";

import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";

export type CheckboxProps = Omit<
  ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
  "asChild" | "children"
>;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(
  function Checkbox({ className, ...props }, ref) {
    return (
      <CheckboxPrimitive.Root
        {...props}
        ref={ref}
        className={joinClasses(
          "group/checkbox inline-flex size-4 shrink-0 items-center justify-center rounded-glossy-sm border border-glossy-border bg-glossy-surface text-glossy-primary-foreground shadow-glossy-sm transition-colors enabled:hover:border-glossy-focus/70 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus data-[state=checked]:border-glossy-primary data-[state=checked]:bg-glossy-primary data-[state=indeterminate]:border-glossy-primary data-[state=indeterminate]:bg-glossy-primary disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-glossy-danger aria-invalid:focus-visible:outline-glossy-danger motion-reduce:transition-none",
          className,
        )}
        data-slot="checkbox"
      >
        <CheckboxPrimitive.Indicator
          className="flex items-center justify-center"
          data-slot="checkbox-indicator"
        >
          <svg
            aria-hidden="true"
            className="size-3.5 group-data-[state=indeterminate]/checkbox:hidden"
            fill="none"
            viewBox="0 0 16 16"
          >
            <path
              d="m3.25 8.25 3 3L12.75 4.75"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
          <svg
            aria-hidden="true"
            className="hidden size-3.5 group-data-[state=indeterminate]/checkbox:block"
            fill="none"
            viewBox="0 0 16 16"
          >
            <path
              d="M3.5 8h9"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
            />
          </svg>
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    );
  },
);
