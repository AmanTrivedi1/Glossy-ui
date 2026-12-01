"use client";

import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";

export type DropdownMenuProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Root
>;
export type DropdownMenuTriggerProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Trigger
>;
export type DropdownMenuContentProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Content
>;
export type DropdownMenuGroupProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Group
>;
export type DropdownMenuLabelProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Label
>;
export type DropdownMenuItemProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Item
>;
export type DropdownMenuCheckboxItemProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.CheckboxItem
>;
export type DropdownMenuRadioGroupProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.RadioGroup
>;
export type DropdownMenuRadioItemProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.RadioItem
>;
export type DropdownMenuSeparatorProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Separator
>;
export type DropdownMenuShortcutProps = ComponentPropsWithoutRef<"span">;
export type DropdownMenuSubProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Sub
>;
export type DropdownMenuSubTriggerProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.SubTrigger
>;
export type DropdownMenuSubContentProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.SubContent
>;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

const contentClasses =
  "glossy-glass z-[110] min-w-40 rounded-glossy-lg border border-glossy-glass-border bg-glossy-surface/95 p-glossy-1 text-glossy-foreground shadow-glossy-raised outline-none backdrop-blur-glossy-glass";
const itemClasses =
  "glossy-dropdown-item relative flex min-h-9 cursor-default select-none items-center gap-glossy-2 rounded-glossy-md px-glossy-3 py-glossy-2 text-glossy-sm focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 motion-reduce:transition-none";
const selectionItemClasses =
  "glossy-dropdown-item relative flex min-h-9 cursor-default select-none items-center gap-glossy-2 rounded-glossy-md py-glossy-2 ps-9 pe-glossy-3 text-glossy-sm focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 motion-reduce:transition-none";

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

function SubmenuIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-3.5 rtl:rotate-180"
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

export function DropdownMenu(props: DropdownMenuProps) {
  return <DropdownMenuPrimitive.Root {...props} />;
}

export const DropdownMenuTrigger = forwardRef<
  HTMLButtonElement,
  DropdownMenuTriggerProps
>(function DropdownMenuTrigger({ className, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.Trigger
      {...props}
      ref={ref}
      className={joinClasses(
        "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus",
        className,
      )}
      data-slot="dropdown-menu-trigger"
    />
  );
});

export const DropdownMenuContent = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Content>,
  DropdownMenuContentProps
>(function DropdownMenuContent(
  { align = "start", className, side = "bottom", sideOffset = 4, ...props },
  ref,
) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        {...props}
        ref={ref}
        align={align}
        className={joinClasses(
          "glossy-dropdown-content",
          contentClasses,
          className,
        )}
        data-slot="dropdown-menu-content"
        side={side}
        sideOffset={sideOffset}
      />
    </DropdownMenuPrimitive.Portal>
  );
});

export const DropdownMenuGroup = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Group>,
  DropdownMenuGroupProps
>(function DropdownMenuGroup({ className, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.Group
      {...props}
      ref={ref}
      className={className}
      data-slot="dropdown-menu-group"
    />
  );
});

export const DropdownMenuLabel = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Label>,
  DropdownMenuLabelProps
>(function DropdownMenuLabel({ className, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.Label
      {...props}
      ref={ref}
      className={joinClasses(
        "px-glossy-3 py-glossy-2 text-glossy-xs font-semibold text-glossy-foreground/65",
        className,
      )}
      data-slot="dropdown-menu-label"
    />
  );
});

export const DropdownMenuItem = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Item>,
  DropdownMenuItemProps
>(function DropdownMenuItem({ className, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.Item
      {...props}
      ref={ref}
      className={joinClasses(itemClasses, className)}
      data-slot="dropdown-menu-item"
    />
  );
});

export const DropdownMenuCheckboxItem = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  DropdownMenuCheckboxItemProps
>(function DropdownMenuCheckboxItem(
  { children, className, onSelect, ...props },
  ref,
) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      {...props}
      ref={ref}
      className={joinClasses(selectionItemClasses, className)}
      data-slot="dropdown-menu-checkbox-item"
      onSelect={(event) => {
        onSelect?.(event);
        if (!event.defaultPrevented) {
          event.preventDefault();
        }
      }}
    >
      <DropdownMenuPrimitive.ItemIndicator className="absolute start-glossy-3 inline-flex size-4 items-center justify-center">
        <CheckIcon />
      </DropdownMenuPrimitive.ItemIndicator>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
});

export const DropdownMenuRadioGroup = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.RadioGroup>,
  DropdownMenuRadioGroupProps
>(function DropdownMenuRadioGroup({ className, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      {...props}
      ref={ref}
      className={className}
      data-slot="dropdown-menu-radio-group"
    />
  );
});

export const DropdownMenuRadioItem = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.RadioItem>,
  DropdownMenuRadioItemProps
>(function DropdownMenuRadioItem({ children, className, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.RadioItem
      {...props}
      ref={ref}
      className={joinClasses(selectionItemClasses, className)}
      data-slot="dropdown-menu-radio-item"
    >
      <DropdownMenuPrimitive.ItemIndicator className="absolute start-glossy-3 inline-flex size-4 items-center justify-center">
        <span className="size-2 rounded-glossy-full bg-current" />
      </DropdownMenuPrimitive.ItemIndicator>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
});

export const DropdownMenuSeparator = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Separator>,
  DropdownMenuSeparatorProps
>(function DropdownMenuSeparator({ className, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.Separator
      {...props}
      ref={ref}
      className={joinClasses(
        "mx-glossy-2 my-glossy-1 h-px bg-glossy-border",
        className,
      )}
      data-slot="dropdown-menu-separator"
    />
  );
});

export const DropdownMenuShortcut = forwardRef<
  HTMLSpanElement,
  DropdownMenuShortcutProps
>(function DropdownMenuShortcut({ className, ...props }, ref) {
  return (
    <span
      {...props}
      ref={ref}
      className={joinClasses(
        "ms-auto text-glossy-xs tracking-widest text-glossy-foreground/55",
        className,
      )}
      data-slot="dropdown-menu-shortcut"
    />
  );
});

export function DropdownMenuSub(props: DropdownMenuSubProps) {
  return <DropdownMenuPrimitive.Sub {...props} />;
}

export const DropdownMenuSubTrigger = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.SubTrigger>,
  DropdownMenuSubTriggerProps
>(function DropdownMenuSubTrigger({ children, className, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      {...props}
      ref={ref}
      className={joinClasses(
        itemClasses,
        "justify-between",
        className,
      )}
      data-slot="dropdown-menu-sub-trigger"
    >
      {children}
      <SubmenuIcon />
    </DropdownMenuPrimitive.SubTrigger>
  );
});

export const DropdownMenuSubContent = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.SubContent>,
  DropdownMenuSubContentProps
>(function DropdownMenuSubContent(
  { className, sideOffset = 4, ...props },
  ref,
) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.SubContent
        {...props}
        ref={ref}
        className={joinClasses(
          "glossy-dropdown-sub-content",
          contentClasses,
          className,
        )}
        data-slot="dropdown-menu-sub-content"
        sideOffset={sideOffset}
      />
    </DropdownMenuPrimitive.Portal>
  );
});
