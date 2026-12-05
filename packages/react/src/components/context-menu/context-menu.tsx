"use client";

import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";

export type ContextMenuProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Root
>;
export type ContextMenuTriggerProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Trigger
>;
export type ContextMenuContentProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Content
>;
export type ContextMenuGroupProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Group
>;
export type ContextMenuLabelProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Label
>;
export type ContextMenuItemProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Item
> & {
  variant?: "default" | "destructive";
};
export type ContextMenuCheckboxItemProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.CheckboxItem
>;
export type ContextMenuRadioGroupProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.RadioGroup
>;
export type ContextMenuRadioItemProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.RadioItem
>;
export type ContextMenuSeparatorProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Separator
>;
export type ContextMenuShortcutProps = ComponentPropsWithoutRef<"span">;
export type ContextMenuSubProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Sub
>;
export type ContextMenuSubTriggerProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.SubTrigger
>;
export type ContextMenuSubContentProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.SubContent
>;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

const contentClasses =
  "glossy-glass z-[110] min-w-40 max-h-[var(--radix-context-menu-content-available-height)] overflow-x-hidden overflow-y-auto overscroll-contain rounded-glossy-lg border border-glossy-glass-border bg-glossy-surface/95 p-glossy-1 text-glossy-foreground shadow-glossy-raised outline-none backdrop-blur-glossy-glass";
const itemClasses =
  "relative flex min-h-9 cursor-default select-none items-center gap-glossy-2 rounded-glossy-md border border-transparent px-glossy-3 py-glossy-2 text-glossy-sm transition-colors data-[highlighted]:border-glossy-border data-[highlighted]:bg-glossy-surface-hover data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus motion-reduce:transition-none";
const selectionItemClasses =
  "relative flex min-h-9 cursor-default select-none items-center gap-glossy-2 rounded-glossy-md border border-transparent py-glossy-2 ps-9 pe-glossy-3 text-glossy-sm transition-colors data-[highlighted]:border-glossy-border data-[highlighted]:bg-glossy-surface-hover data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus motion-reduce:transition-none";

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

export function ContextMenu(props: ContextMenuProps) {
  return <ContextMenuPrimitive.Root {...props} />;
}

export const ContextMenuTrigger = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Trigger>,
  ContextMenuTriggerProps
>(function ContextMenuTrigger({ className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.Trigger
      {...props}
      ref={ref}
      className={className}
      data-slot="context-menu-trigger"
    />
  );
});

export const ContextMenuContent = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Content>,
  ContextMenuContentProps
>(function ContextMenuContent({ className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content
        {...props}
        ref={ref}
        className={joinClasses(contentClasses, className)}
        data-slot="context-menu-content"
      />
    </ContextMenuPrimitive.Portal>
  );
});

export const ContextMenuGroup = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Group>,
  ContextMenuGroupProps
>(function ContextMenuGroup({ className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.Group
      {...props}
      ref={ref}
      className={className}
      data-slot="context-menu-group"
    />
  );
});

export const ContextMenuLabel = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Label>,
  ContextMenuLabelProps
>(function ContextMenuLabel({ className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.Label
      {...props}
      ref={ref}
      className={joinClasses(
        "px-glossy-3 py-glossy-2 text-glossy-xs font-semibold text-glossy-foreground/65",
        className,
      )}
      data-slot="context-menu-label"
    />
  );
});

export const ContextMenuItem = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Item>,
  ContextMenuItemProps
>(function ContextMenuItem(
  { className, variant = "default", ...props },
  ref,
) {
  return (
    <ContextMenuPrimitive.Item
      {...props}
      ref={ref}
      className={joinClasses(
        itemClasses,
        variant === "destructive"
          ? "text-glossy-danger data-[highlighted]:bg-glossy-danger/10 data-[highlighted]:border-glossy-danger/30"
          : undefined,
        className,
      )}
      data-slot="context-menu-item"
      data-variant={variant}
    />
  );
});

export const ContextMenuCheckboxItem = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.CheckboxItem>,
  ContextMenuCheckboxItemProps
>(function ContextMenuCheckboxItem(
  { children, className, onSelect, ...props },
  ref,
) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      {...props}
      ref={ref}
      className={joinClasses(selectionItemClasses, className)}
      data-slot="context-menu-checkbox-item"
      onSelect={(event) => {
        onSelect?.(event);
        if (!event.defaultPrevented) event.preventDefault();
      }}
    >
      <ContextMenuPrimitive.ItemIndicator className="absolute start-glossy-3 inline-flex size-4 items-center justify-center">
        <CheckIcon />
      </ContextMenuPrimitive.ItemIndicator>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  );
});

export const ContextMenuRadioGroup = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.RadioGroup>,
  ContextMenuRadioGroupProps
>(function ContextMenuRadioGroup({ className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.RadioGroup
      {...props}
      ref={ref}
      className={className}
      data-slot="context-menu-radio-group"
    />
  );
});

export const ContextMenuRadioItem = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.RadioItem>,
  ContextMenuRadioItemProps
>(function ContextMenuRadioItem({ children, className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.RadioItem
      {...props}
      ref={ref}
      className={joinClasses(selectionItemClasses, className)}
      data-slot="context-menu-radio-item"
    >
      <ContextMenuPrimitive.ItemIndicator className="absolute start-glossy-3 inline-flex size-4 items-center justify-center">
        <span className="size-2 rounded-glossy-full bg-current" />
      </ContextMenuPrimitive.ItemIndicator>
      {children}
    </ContextMenuPrimitive.RadioItem>
  );
});

export const ContextMenuSeparator = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Separator>,
  ContextMenuSeparatorProps
>(function ContextMenuSeparator({ className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.Separator
      {...props}
      ref={ref}
      className={joinClasses(
        "mx-glossy-2 my-glossy-1 h-px bg-glossy-border",
        className,
      )}
      data-slot="context-menu-separator"
    />
  );
});

export const ContextMenuShortcut = forwardRef<
  HTMLSpanElement,
  ContextMenuShortcutProps
>(function ContextMenuShortcut({ className, ...props }, ref) {
  return (
    <span
      {...props}
      ref={ref}
      className={joinClasses(
        "ms-auto text-glossy-xs tracking-widest text-glossy-foreground/55",
        className,
      )}
      data-slot="context-menu-shortcut"
    />
  );
});

export function ContextMenuSub(props: ContextMenuSubProps) {
  return <ContextMenuPrimitive.Sub {...props} />;
}

export const ContextMenuSubTrigger = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.SubTrigger>,
  ContextMenuSubTriggerProps
>(function ContextMenuSubTrigger({ children, className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.SubTrigger
      {...props}
      ref={ref}
      className={joinClasses(itemClasses, "justify-between", className)}
      data-slot="context-menu-sub-trigger"
    >
      {children}
      <SubmenuIcon />
    </ContextMenuPrimitive.SubTrigger>
  );
});

export const ContextMenuSubContent = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.SubContent>,
  ContextMenuSubContentProps
>(function ContextMenuSubContent({ className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.SubContent
        {...props}
        ref={ref}
        className={joinClasses(
          "glossy-glass z-[110] min-w-40 max-h-[var(--radix-context-menu-content-available-height)] overflow-x-hidden overflow-y-auto overscroll-contain rounded-glossy-lg border border-glossy-glass-border bg-glossy-surface/95 p-glossy-1 text-glossy-foreground shadow-glossy-raised outline-none backdrop-blur-glossy-glass",
          className,
        )}
        data-slot="context-menu-sub-content"
      />
    </ContextMenuPrimitive.Portal>
  );
});

