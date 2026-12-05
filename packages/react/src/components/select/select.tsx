"use client";

import * as SelectPrimitive from "@radix-ui/react-select";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";

export type SelectProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Root>;
export type SelectTriggerProps = ComponentPropsWithoutRef<
  typeof SelectPrimitive.Trigger
>;
export type SelectValueProps = ComponentPropsWithoutRef<
  typeof SelectPrimitive.Value
>;
export type SelectContentProps = ComponentPropsWithoutRef<
  typeof SelectPrimitive.Content
>;
export type SelectGroupProps = ComponentPropsWithoutRef<
  typeof SelectPrimitive.Group
>;
export type SelectLabelProps = ComponentPropsWithoutRef<
  typeof SelectPrimitive.Label
>;
export type SelectItemProps = ComponentPropsWithoutRef<
  typeof SelectPrimitive.Item
>;
export type SelectSeparatorProps = ComponentPropsWithoutRef<
  typeof SelectPrimitive.Separator
>;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

function ChevronDownIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0 opacity-60"
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        d="m4 6 4 4 4-4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function ChevronUpIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-3.5"
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        d="m4 10 4-4 4 4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function ChevronDownSmallIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-3.5"
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        d="m4 6 4 4 4-4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" className="size-3.5" fill="none" viewBox="0 0 16 16">
      <path
        d="m3.25 8.25 3 3 6.5-6.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export function Select(props: SelectProps) {
  return <SelectPrimitive.Root {...props} />;
}

export const SelectTrigger = forwardRef<
  ComponentRef<typeof SelectPrimitive.Trigger>,
  SelectTriggerProps
>(function SelectTrigger({ children, className, ...props }, ref) {
  return (
    <SelectPrimitive.Trigger
      {...props}
      ref={ref}
      className={joinClasses(
        "inline-flex min-h-glossy-control w-full items-center justify-between gap-glossy-2 rounded-glossy-control border border-glossy-border bg-glossy-surface px-glossy-3 py-glossy-2 text-start text-glossy-sm text-glossy-foreground shadow-glossy-sm transition-[border-color,box-shadow] hover:border-glossy-focus/70 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-2 aria-invalid:border-glossy-danger data-[placeholder]:text-glossy-foreground/50 data-[state=open]:border-glossy-focus/70 motion-reduce:transition-none",
        className,
      )}
      data-slot="select-trigger"
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
});

export const SelectValue = forwardRef<
  ComponentRef<typeof SelectPrimitive.Value>,
  SelectValueProps
>(function SelectValue({ className, ...props }, ref) {
  return (
    <SelectPrimitive.Value
      {...props}
      ref={ref}
      className={joinClasses("min-w-0 flex-1 truncate text-start", className)}
      data-slot="select-value"
    />
  );
});

export const SelectContent = forwardRef<
  ComponentRef<typeof SelectPrimitive.Content>,
  SelectContentProps
>(function SelectContent(
  {
    align = "start",
    className,
    position = "popper",
    sideOffset = 4,
    ...props
  },
  ref,
) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        {...props}
        ref={ref}
        align={align}
        className={joinClasses(
          "glossy-glass z-[110] max-h-[var(--radix-select-content-available-height)] min-w-32 overflow-hidden rounded-glossy-lg border border-glossy-glass-border bg-glossy-surface/95 p-glossy-1 text-glossy-foreground shadow-glossy-raised outline-none backdrop-blur-glossy-glass data-[position=popper]:min-w-[var(--radix-select-trigger-width)]",
          className,
        )}
        data-slot="select-content"
        position={position}
        sideOffset={sideOffset}
      >
        <SelectPrimitive.ScrollUpButton
          className="flex h-7 cursor-default items-center justify-center text-glossy-foreground/65"
          data-slot="select-scroll-up-button"
        >
          <ChevronUpIcon />
        </SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport className="p-glossy-1">
          {props.children}
        </SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton
          className="flex h-7 cursor-default items-center justify-center text-glossy-foreground/65"
          data-slot="select-scroll-down-button"
        >
          <ChevronDownSmallIcon />
        </SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
});

export const SelectGroup = forwardRef<
  ComponentRef<typeof SelectPrimitive.Group>,
  SelectGroupProps
>(function SelectGroup({ className, ...props }, ref) {
  return (
    <SelectPrimitive.Group
      {...props}
      ref={ref}
      className={className}
      data-slot="select-group"
    />
  );
});

export const SelectLabel = forwardRef<
  ComponentRef<typeof SelectPrimitive.Label>,
  SelectLabelProps
>(function SelectLabel({ className, ...props }, ref) {
  return (
    <SelectPrimitive.Label
      {...props}
      ref={ref}
      className={joinClasses(
        "px-glossy-3 py-glossy-2 text-glossy-xs font-semibold text-glossy-foreground/65",
        className,
      )}
      data-slot="select-label"
    />
  );
});

export const SelectItem = forwardRef<
  ComponentRef<typeof SelectPrimitive.Item>,
  SelectItemProps
>(function SelectItem({ children, className, ...props }, ref) {
  return (
    <SelectPrimitive.Item
      {...props}
      ref={ref}
      className={joinClasses(
        "relative flex min-h-9 w-full cursor-default select-none items-center rounded-glossy-md py-glossy-2 ps-9 pe-glossy-3 text-glossy-sm outline-none data-[highlighted]:bg-glossy-surface-hover data-[highlighted]:text-glossy-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className,
      )}
      data-slot="select-item"
    >
      <span className="absolute start-glossy-3 inline-flex size-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
});

export const SelectSeparator = forwardRef<
  ComponentRef<typeof SelectPrimitive.Separator>,
  SelectSeparatorProps
>(function SelectSeparator({ className, ...props }, ref) {
  return (
    <SelectPrimitive.Separator
      {...props}
      ref={ref}
      className={joinClasses(
        "mx-glossy-2 my-glossy-1 h-px bg-glossy-border",
        className,
      )}
      data-slot="select-separator"
    />
  );
});
