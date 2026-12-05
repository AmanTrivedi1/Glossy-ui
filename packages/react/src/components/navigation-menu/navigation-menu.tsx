"use client";

import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";

export type NavigationMenuProps = Omit<
  ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>,
  "asChild"
>;
export type NavigationMenuListProps = ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.List
>;
export type NavigationMenuItemProps = ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.Item
>;
export type NavigationMenuTriggerProps = Omit<
  ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger>,
  "asChild"
>;
export type NavigationMenuContentProps = ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.Content
>;
export type NavigationMenuLinkProps = ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.Link
>;
export type NavigationMenuIndicatorProps = ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.Indicator
>;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

function ChevronDownIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-3.5 shrink-0 transition-transform duration-200 group-data-[state=open]/navigation-trigger:rotate-180 motion-reduce:transition-none"
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        d="m3.5 6 4.5 4.5L12.5 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export const NavigationMenu = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Root>,
  NavigationMenuProps
>(function NavigationMenu({ children, className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Root
      {...props}
      ref={ref}
      className={joinClasses(
        "relative z-10 flex max-w-max items-center justify-center",
        className,
      )}
      data-slot="navigation-menu"
    >
      {children}
      <div className="absolute start-0 top-full flex w-full justify-center [perspective:2000px]">
        <NavigationMenuPrimitive.Viewport
          className="relative mt-glossy-2 h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] max-w-[calc(100vw-2rem)] shrink-0 origin-top overflow-hidden rounded-glossy-xl border border-glossy-glass-border bg-glossy-surface/95 shadow-glossy-raised backdrop-blur-glossy-glass transition-[width,height] duration-300 motion-reduce:transition-none"
          data-slot="navigation-menu-viewport"
        />
      </div>
    </NavigationMenuPrimitive.Root>
  );
});

export const NavigationMenuList = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.List>,
  NavigationMenuListProps
>(function NavigationMenuList({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.List
      {...props}
      ref={ref}
      className={joinClasses(
        "relative flex list-none items-center gap-glossy-1 p-0 data-[orientation=vertical]:flex-col",
        className,
      )}
      data-slot="navigation-menu-list"
    />
  );
});

export const NavigationMenuItem = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Item>,
  NavigationMenuItemProps
>(function NavigationMenuItem({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Item
      {...props}
      ref={ref}
      className={joinClasses("relative", className)}
      data-slot="navigation-menu-item"
    />
  );
});

export const NavigationMenuTrigger = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Trigger>,
  NavigationMenuTriggerProps
>(function NavigationMenuTrigger({ children, className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Trigger
      {...props}
      ref={ref}
      className={joinClasses(
        "group/navigation-trigger inline-flex min-h-9 items-center justify-center gap-glossy-2 rounded-glossy-md px-glossy-3 text-glossy-sm font-medium text-glossy-foreground outline-none transition-colors hover:bg-glossy-surface-raised/60 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus data-[state=open]:bg-glossy-surface-raised/70 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 motion-reduce:transition-none",
        className,
      )}
      data-slot="navigation-menu-trigger"
    >
      {children}
      <ChevronDownIcon />
    </NavigationMenuPrimitive.Trigger>
  );
});

export const NavigationMenuContent = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Content>,
  NavigationMenuContentProps
>(function NavigationMenuContent({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Content
      {...props}
      ref={ref}
      className={joinClasses(
        "absolute start-0 top-0 w-max min-w-64 max-w-[calc(100vw-2rem)] p-glossy-3 text-glossy-foreground outline-none",
        className,
      )}
      data-slot="navigation-menu-content"
    />
  );
});

export const NavigationMenuLink = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Link>,
  NavigationMenuLinkProps
>(function NavigationMenuLink({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Link
      {...props}
      ref={ref}
      className={joinClasses(
        "inline-flex min-h-9 items-center gap-glossy-2 rounded-glossy-md px-glossy-3 py-glossy-2 text-glossy-sm text-glossy-foreground outline-none transition-colors hover:bg-glossy-surface-raised/60 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus data-[active]:bg-glossy-surface-raised/70 data-[active]:text-glossy-primary motion-reduce:transition-none",
        className,
      )}
      data-slot="navigation-menu-link"
    />
  );
});

export const NavigationMenuIndicator = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Indicator>,
  NavigationMenuIndicatorProps
>(function NavigationMenuIndicator({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Indicator
      {...props}
      ref={ref}
      className={joinClasses(
        "absolute top-full z-[1] mt-glossy-1 flex h-2.5 items-end justify-center overflow-hidden transition-[width,transform] duration-200 data-[state=hidden]:opacity-0 motion-reduce:transition-none",
        className,
      )}
      data-slot="navigation-menu-indicator"
    >
      <span className="size-2 rotate-45 rounded-tl-sm border-l border-t border-glossy-border bg-glossy-surface" />
    </NavigationMenuPrimitive.Indicator>
  );
});
