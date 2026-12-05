"use client";

import * as MenubarPrimitive from "@radix-ui/react-menubar";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";

export type MenubarProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Root
>;
export type MenubarMenuProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Menu
>;
export type MenubarTriggerProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Trigger
>;
export type MenubarContentProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Content
>;
export type MenubarGroupProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Group
>;
export type MenubarLabelProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Label
>;
export type MenubarItemProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Item
>;
export type MenubarCheckboxItemProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.CheckboxItem
>;
export type MenubarRadioGroupProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.RadioGroup
>;
export type MenubarRadioItemProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.RadioItem
>;
export type MenubarSeparatorProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Separator
>;
export type MenubarShortcutProps = ComponentPropsWithoutRef<"span">;
export type MenubarSubProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Sub
>;
export type MenubarSubTriggerProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.SubTrigger
>;
export type MenubarSubContentProps = ComponentPropsWithoutRef<
  typeof MenubarPrimitive.SubContent
>;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

const contentClasses =
  "glossy-glass z-[110] max-h-[var(--radix-menubar-content-available-height)] min-w-48 overflow-x-hidden overflow-y-auto overscroll-contain rounded-glossy-lg border border-glossy-glass-border bg-glossy-surface/95 p-glossy-1 text-glossy-foreground shadow-glossy-raised outline-none backdrop-blur-glossy-glass";
const itemClasses =
  "relative flex min-h-9 w-full cursor-default select-none items-center gap-glossy-2 rounded-glossy-md border border-transparent px-glossy-3 py-glossy-2 text-start text-glossy-sm outline-none transition-colors data-[highlighted]:border-glossy-border data-[highlighted]:bg-glossy-surface-hover data-[disabled]:pointer-events-none data-[disabled]:opacity-50 motion-reduce:transition-none";
const selectionItemClasses =
  "relative flex min-h-9 w-full cursor-default select-none items-center gap-glossy-2 rounded-glossy-md border border-transparent py-glossy-2 ps-9 pe-glossy-3 text-start text-glossy-sm outline-none transition-colors data-[highlighted]:border-glossy-border data-[highlighted]:bg-glossy-surface-hover data-[disabled]:pointer-events-none data-[disabled]:opacity-50 motion-reduce:transition-none";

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

export const Menubar = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Root>,
  MenubarProps
>(function Menubar({ className, ...props }, ref) {
  return (
    <MenubarPrimitive.Root
      {...props}
      ref={ref}
      className={joinClasses(
        "glossy-glass inline-flex min-h-10 items-center gap-glossy-1 rounded-glossy-lg border border-glossy-glass-border bg-glossy-surface/75 p-glossy-1 text-glossy-foreground shadow-glossy-sm",
        className,
      )}
      data-slot="menubar"
    />
  );
});

export function MenubarMenu(props: MenubarMenuProps) {
  return <MenubarPrimitive.Menu {...props} />;
}

export const MenubarTrigger = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Trigger>,
  MenubarTriggerProps
>(function MenubarTrigger({ className, ...props }, ref) {
  return (
    <MenubarPrimitive.Trigger
      {...props}
      ref={ref}
      className={joinClasses(
        "flex min-h-8 items-center gap-glossy-2 rounded-glossy-md px-glossy-3 text-glossy-sm font-medium outline-none transition-colors hover:bg-glossy-surface-raised/60 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus data-[state=open]:bg-glossy-surface-raised/80 data-[highlighted]:bg-glossy-surface-raised/60 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 motion-reduce:transition-none",
        className,
      )}
      data-slot="menubar-trigger"
    />
  );
});

export const MenubarContent = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Content>,
  MenubarContentProps
>(function MenubarContent(
  { align = "start", className, side = "bottom", sideOffset = 4, ...props },
  ref,
) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content
        {...props}
        ref={ref}
        align={align}
        className={joinClasses(
          "glossy-menubar-content",
          contentClasses,
          className,
        )}
        data-slot="menubar-content"
        side={side}
        sideOffset={sideOffset}
      />
    </MenubarPrimitive.Portal>
  );
});

export const MenubarGroup = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Group>,
  MenubarGroupProps
>(function MenubarGroup({ className, ...props }, ref) {
  return (
    <MenubarPrimitive.Group
      {...props}
      ref={ref}
      className={className}
      data-slot="menubar-group"
    />
  );
});

export const MenubarLabel = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Label>,
  MenubarLabelProps
>(function MenubarLabel({ className, ...props }, ref) {
  return (
    <MenubarPrimitive.Label
      {...props}
      ref={ref}
      className={joinClasses(
        "px-glossy-3 py-glossy-2 text-glossy-xs font-semibold text-glossy-foreground/65",
        className,
      )}
      data-slot="menubar-label"
    />
  );
});

export const MenubarItem = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Item>,
  MenubarItemProps
>(function MenubarItem({ className, ...props }, ref) {
  return (
    <MenubarPrimitive.Item
      {...props}
      ref={ref}
      className={joinClasses(itemClasses, className)}
      data-slot="menubar-item"
    />
  );
});

export const MenubarCheckboxItem = forwardRef<
  ComponentRef<typeof MenubarPrimitive.CheckboxItem>,
  MenubarCheckboxItemProps
>(function MenubarCheckboxItem(
  { children, className, onSelect, ...props },
  ref,
) {
  return (
    <MenubarPrimitive.CheckboxItem
      {...props}
      ref={ref}
      className={joinClasses(selectionItemClasses, className)}
      data-slot="menubar-checkbox-item"
      onSelect={(event) => {
        onSelect?.(event);
        if (!event.defaultPrevented) event.preventDefault();
      }}
    >
      <MenubarPrimitive.ItemIndicator className="absolute start-glossy-3 inline-flex size-4 items-center justify-center">
        <CheckIcon />
      </MenubarPrimitive.ItemIndicator>
      {children}
    </MenubarPrimitive.CheckboxItem>
  );
});

export const MenubarRadioGroup = forwardRef<
  ComponentRef<typeof MenubarPrimitive.RadioGroup>,
  MenubarRadioGroupProps
>(function MenubarRadioGroup({ className, ...props }, ref) {
  return (
    <MenubarPrimitive.RadioGroup
      {...props}
      ref={ref}
      className={className}
      data-slot="menubar-radio-group"
    />
  );
});

export const MenubarRadioItem = forwardRef<
  ComponentRef<typeof MenubarPrimitive.RadioItem>,
  MenubarRadioItemProps
>(function MenubarRadioItem({ children, className, ...props }, ref) {
  return (
    <MenubarPrimitive.RadioItem
      {...props}
      ref={ref}
      className={joinClasses(selectionItemClasses, className)}
      data-slot="menubar-radio-item"
    >
      <MenubarPrimitive.ItemIndicator className="absolute start-glossy-3 inline-flex size-4 items-center justify-center">
        <span className="size-2 rounded-glossy-full bg-current" />
      </MenubarPrimitive.ItemIndicator>
      {children}
    </MenubarPrimitive.RadioItem>
  );
});

export const MenubarSeparator = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Separator>,
  MenubarSeparatorProps
>(function MenubarSeparator({ className, ...props }, ref) {
  return (
    <MenubarPrimitive.Separator
      {...props}
      ref={ref}
      className={joinClasses(
        "mx-glossy-2 my-glossy-1 h-px bg-glossy-border",
        className,
      )}
      data-slot="menubar-separator"
    />
  );
});

export const MenubarShortcut = forwardRef<
  HTMLSpanElement,
  MenubarShortcutProps
>(function MenubarShortcut({ className, ...props }, ref) {
  return (
    <span
      {...props}
      ref={ref}
      className={joinClasses(
        "ms-auto text-glossy-xs tracking-widest text-glossy-foreground/55",
        className,
      )}
      data-slot="menubar-shortcut"
    />
  );
});

export function MenubarSub(props: MenubarSubProps) {
  return <MenubarPrimitive.Sub {...props} />;
}

export const MenubarSubTrigger = forwardRef<
  ComponentRef<typeof MenubarPrimitive.SubTrigger>,
  MenubarSubTriggerProps
>(function MenubarSubTrigger({ children, className, ...props }, ref) {
  return (
    <MenubarPrimitive.SubTrigger
      {...props}
      ref={ref}
      className={joinClasses(itemClasses, "justify-between", className)}
      data-slot="menubar-sub-trigger"
    >
      {children}
      <SubmenuIcon />
    </MenubarPrimitive.SubTrigger>
  );
});

export const MenubarSubContent = forwardRef<
  ComponentRef<typeof MenubarPrimitive.SubContent>,
  MenubarSubContentProps
>(function MenubarSubContent({ className, sideOffset = 4, ...props }, ref) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.SubContent
        {...props}
        ref={ref}
        className={joinClasses(
          "glossy-menubar-sub-content",
          contentClasses,
          className,
        )}
        data-slot="menubar-sub-content"
        sideOffset={sideOffset}
      />
    </MenubarPrimitive.Portal>
  );
});
