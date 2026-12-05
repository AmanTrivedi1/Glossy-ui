"use client";

import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";

export type RadioGroupProps = ComponentPropsWithoutRef<
  typeof RadioGroupPrimitive.Root
>;
export type RadioGroupItemProps = ComponentPropsWithoutRef<
  typeof RadioGroupPrimitive.Item
>;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  function RadioGroup({ className, ...props }, ref) {
    return (
      <RadioGroupPrimitive.Root
        {...props}
        ref={ref}
        className={joinClasses("grid gap-glossy-2", className)}
        data-slot="radio-group"
      />
    );
  },
);

export const RadioGroupItem = forwardRef<
  HTMLButtonElement,
  RadioGroupItemProps
>(function RadioGroupItem({ className, ...props }, ref) {
  return (
    <RadioGroupPrimitive.Item
      {...props}
      ref={ref}
      className={joinClasses(
        "inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-glossy-border bg-glossy-surface text-glossy-primary shadow-glossy-sm transition-colors enabled:hover:border-glossy-focus/70 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus data-[state=checked]:border-glossy-primary disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-glossy-danger aria-invalid:focus-visible:outline-glossy-danger motion-reduce:transition-none",
        className,
      )}
      data-slot="radio-group-item"
    >
      <RadioGroupPrimitive.Indicator
        className="flex items-center justify-center"
        data-slot="radio-group-indicator"
      >
        <span aria-hidden="true" className="size-2 rounded-full bg-current" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
});
