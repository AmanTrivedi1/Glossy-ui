"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "../sheet/index.js";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip/index.js";

export type SidebarSide = "left" | "right";
export type SidebarVariant = "sidebar" | "floating" | "inset";
export type SidebarCollapsible = "offcanvas" | "icon" | "none";
export type SidebarMenuButtonSize = "sm" | "default" | "lg";

type SidebarStyle = React.CSSProperties & {
  "--glossy-sidebar-width"?: string;
  "--glossy-sidebar-width-icon"?: string;
  "--glossy-sidebar-width-mobile"?: string;
};

type SidebarWidthVariables = Required<
  Pick<
    SidebarStyle,
    | "--glossy-sidebar-width"
    | "--glossy-sidebar-width-icon"
    | "--glossy-sidebar-width-mobile"
  >
>;

export type SidebarContextValue = {
  collapsible: SidebarCollapsible;
  isMobile: boolean;
  open: boolean;
  openMobile: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setOpenMobile: React.Dispatch<React.SetStateAction<boolean>>;
  state: "expanded" | "collapsed";
  toggleSidebar: () => void;
};

export type SidebarProviderProps = Omit<
  React.ComponentPropsWithoutRef<"div">,
  "style"
> & {
  defaultOpen?: boolean;
  keyboardShortcut?: string | false;
  onOpenChange?: (open: boolean) => void;
  open?: boolean;
  style?: SidebarStyle;
};

export type SidebarProps = Omit<
  React.ComponentPropsWithoutRef<"div">,
  "style"
> & {
    collapsible?: SidebarCollapsible;
    side?: SidebarSide;
    style?: SidebarStyle;
    variant?: SidebarVariant;
  };

export type SidebarMenuButtonProps =
  React.ComponentPropsWithoutRef<"button"> & {
    asChild?: boolean;
    closeOnSelect?: boolean;
    isActive?: boolean;
    size?: SidebarMenuButtonSize;
    tooltip?: React.ReactNode;
    tooltipSide?: "top" | "right" | "bottom" | "left";
  };

export type SidebarMenuActionProps =
  React.ComponentPropsWithoutRef<"button"> & {
    showOnHover?: boolean;
  };

export type SidebarMenuSubButtonProps =
  React.ComponentPropsWithoutRef<"button"> & {
    asChild?: boolean;
    closeOnSelect?: boolean;
    isActive?: boolean;
  };

export type SidebarMenuSkeletonProps =
  React.ComponentPropsWithoutRef<"div"> & {
    showIcon?: boolean;
  };

type SidebarInternalContextValue = SidebarContextValue & {
  setCollapsible: React.Dispatch<React.SetStateAction<SidebarCollapsible>>;
  widthVariables: SidebarWidthVariables;
};

const SidebarContext =
  React.createContext<SidebarInternalContextValue | null>(null);
const SidebarSideContext = React.createContext<SidebarSide>("left");
const mobileMediaQuery = "(max-width: 47.999rem)";

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

function useIsMobile(): boolean {
  const subscribe = React.useCallback((onChange: () => void) => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return () => {};
    }

    const mediaQuery = window.matchMedia(mobileMediaQuery);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  const getSnapshot = React.useCallback(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia(mobileMediaQuery).matches,
    [],
  );

  return React.useSyncExternalStore(subscribe, getSnapshot, () => false);
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  return (
    target.isContentEditable ||
    target.closest("input, textarea, select, [contenteditable='true']") !== null
  );
}

export const SidebarProvider = React.forwardRef<
  HTMLDivElement,
  SidebarProviderProps
>(function SidebarProvider(
  {
    children,
    className,
    defaultOpen = true,
    keyboardShortcut = "b",
    onOpenChange,
    open: controlledOpen,
    style,
    ...props
  },
  ref,
) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const [openMobile, setOpenMobile] = React.useState(false);
  const [collapsible, setCollapsible] =
    React.useState<SidebarCollapsible>("offcanvas");
  const isMobile = useIsMobile();
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;
  const state: SidebarContextValue["state"] = open ? "expanded" : "collapsed";

  const widthVariables: SidebarWidthVariables = {
    "--glossy-sidebar-width":
      style?.["--glossy-sidebar-width"] ?? "16rem",
    "--glossy-sidebar-width-icon":
      style?.["--glossy-sidebar-width-icon"] ?? "3.25rem",
    "--glossy-sidebar-width-mobile":
      style?.["--glossy-sidebar-width-mobile"] ?? "18rem",
  };

  const setOpen = React.useCallback<
    React.Dispatch<React.SetStateAction<boolean>>
  >(
    (value) => {
      const nextOpen =
        typeof value === "function" ? value(open) : value;

      if (!isControlled) {
        setUncontrolledOpen(nextOpen);
      }

      onOpenChange?.(nextOpen);
    },
    [isControlled, onOpenChange, open],
  );

  const toggleSidebar = React.useCallback(() => {
    if (isMobile) {
      setOpenMobile((current) => !current);
      return;
    }

    if (collapsible === "none") {
      return;
    }

    setOpen((current) => !current);
  }, [collapsible, isMobile, setOpen]);

  React.useEffect(() => {
    if (!isMobile && openMobile) {
      setOpenMobile(false);
    }
  }, [isMobile, openMobile]);

  React.useEffect(() => {
    if (!keyboardShortcut) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        !(event.metaKey || event.ctrlKey) ||
        event.altKey ||
        event.shiftKey ||
        event.key.toLowerCase() !== keyboardShortcut.toLowerCase() ||
        isEditableTarget(event.target)
      ) {
        return;
      }

      event.preventDefault();
      toggleSidebar();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [keyboardShortcut, toggleSidebar]);

  const contextValue = React.useMemo<SidebarInternalContextValue>(
    () => ({
      collapsible,
      isMobile,
      open,
      openMobile,
      setCollapsible,
      setOpen,
      setOpenMobile,
      state,
      toggleSidebar,
      widthVariables,
    }),
    [
      collapsible,
      isMobile,
      open,
      openMobile,
      setCollapsible,
      setOpen,
      state,
      toggleSidebar,
      widthVariables["--glossy-sidebar-width"],
      widthVariables["--glossy-sidebar-width-icon"],
      widthVariables["--glossy-sidebar-width-mobile"],
    ],
  );

  return (
    <TooltipProvider>
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SidebarContext.Provider value={contextValue}>
          <div
            {...props}
            ref={ref}
            className={joinClasses(
              "glossy-sidebar-provider group/sidebar-wrapper flex min-h-svh w-full",
              className,
            )}
            data-mobile={isMobile ? "true" : "false"}
            data-slot="sidebar-provider"
            data-state={state}
            style={{ ...widthVariables, ...style }}
          >
            {children}
          </div>
        </SidebarContext.Provider>
      </Sheet>
    </TooltipProvider>
  );
});

function useSidebarContext(): SidebarInternalContextValue {
  const context = React.useContext(SidebarContext);

  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }

  return context;
}

export function useSidebar(): SidebarContextValue {
  const {
    collapsible,
    isMobile,
    open,
    openMobile,
    setOpen,
    setOpenMobile,
    state,
    toggleSidebar,
  } = useSidebarContext();

  return {
    collapsible,
    isMobile,
    open,
    openMobile,
    setOpen,
    setOpenMobile,
    state,
    toggleSidebar,
  };
}

export const Sidebar = React.forwardRef<HTMLDivElement, SidebarProps>(
  function Sidebar(
    {
      children,
      className,
      collapsible = "offcanvas",
      id,
      role,
      side = "left",
      style,
      variant = "sidebar",
      ...props
    },
    ref,
  ) {
    const {
      isMobile,
      open,
      openMobile,
      setCollapsible,
      setOpenMobile,
      widthVariables,
    } = useSidebarContext();
    React.useEffect(() => {
      setCollapsible(collapsible);
    }, [collapsible, setCollapsible]);
    const expanded = isMobile ? openMobile : open || collapsible === "none";
    const sidebarClassName = joinClasses(
      "glossy-sidebar",
      variant === "floating" ? "glossy-glass" : undefined,
      className,
    );
    const sidebarChildren = (
      <SidebarSideContext.Provider value={side}>
        {children}
      </SidebarSideContext.Provider>
    );

    if (isMobile) {
      const mobileWidth =
        style?.["--glossy-sidebar-width-mobile"] ??
        widthVariables["--glossy-sidebar-width-mobile"];

      return (
        <SheetContent
          {...props}
          ref={ref}
          aria-describedby={undefined}
          className={joinClasses("glossy-sidebar-mobile p-0", sidebarClassName)}
          data-collapsible={collapsible}
          data-mobile="true"
          data-side={side}
          data-state={expanded ? "expanded" : "collapsed"}
          data-variant={variant}
          id={id}
          role={role ?? "dialog"}
          side={side}
          showCloseButton
          style={{
            ...widthVariables,
            ...style,
            "--glossy-sheet-size": mobileWidth,
          }}
        >
          <SheetTitle className="sr-only">Primary navigation</SheetTitle>
          {sidebarChildren}
        </SheetContent>
      );
    }

    return (
      <div
        {...props}
        ref={ref}
        className={sidebarClassName}
        data-collapsible={collapsible}
        data-side={side}
        data-slot="sidebar"
        data-state={expanded ? "expanded" : "collapsed"}
        data-variant={variant}
        id={id}
        role={role ?? "complementary"}
        aria-label={props["aria-label"] ?? "Primary navigation"}
        style={style}
      >
        {sidebarChildren}
      </div>
    );
  },
);

export type SidebarSectionProps = React.ComponentPropsWithoutRef<"div">;
export type SidebarHeaderProps = SidebarSectionProps;
export type SidebarContentProps = SidebarSectionProps;
export type SidebarFooterProps = SidebarSectionProps;
export type SidebarGroupProps = SidebarSectionProps;
export type SidebarGroupLabelProps = SidebarSectionProps;
export type SidebarGroupContentProps = SidebarSectionProps;
export type SidebarGroupActionProps =
  React.ComponentPropsWithoutRef<"button">;
export type SidebarMenuProps = React.ComponentPropsWithoutRef<"ul">;
export type SidebarMenuItemProps = React.ComponentPropsWithoutRef<"li">;
export type SidebarMenuBadgeProps = React.ComponentPropsWithoutRef<"span">;
export type SidebarMenuSubProps = React.ComponentPropsWithoutRef<"ul">;
export type SidebarMenuSubItemProps = React.ComponentPropsWithoutRef<"li">;
export type SidebarTriggerProps = React.ComponentPropsWithoutRef<"button">;
export type SidebarRailProps = React.ComponentPropsWithoutRef<"button">;
export type SidebarInsetProps = React.ComponentPropsWithoutRef<"main">;

function createSidebarSection(
  displayName: string,
  className: string,
  dataSlot: string,
) {
  const Component = React.forwardRef<HTMLDivElement, SidebarSectionProps>(
    function SidebarSection({ className: customClassName, ...props }, ref) {
      return (
        <div
          {...props}
          ref={ref}
          className={joinClasses(className, customClassName)}
          data-slot={dataSlot}
        />
      );
    },
  );
  Component.displayName = displayName;
  return Component;
}

export const SidebarHeader = createSidebarSection(
  "SidebarHeader",
  "glossy-sidebar-header",
  "sidebar-header",
);
export const SidebarContent = createSidebarSection(
  "SidebarContent",
  "glossy-sidebar-content",
  "sidebar-content",
);
export const SidebarFooter = createSidebarSection(
  "SidebarFooter",
  "glossy-sidebar-footer",
  "sidebar-footer",
);
export const SidebarGroup = createSidebarSection(
  "SidebarGroup",
  "glossy-sidebar-group",
  "sidebar-group",
);
export const SidebarGroupContent = createSidebarSection(
  "SidebarGroupContent",
  "glossy-sidebar-group-content",
  "sidebar-group-content",
);

export const SidebarGroupLabel = React.forwardRef<
  HTMLDivElement,
  SidebarGroupLabelProps
>(function SidebarGroupLabel({ className, ...props }, ref) {
  return (
    <div
      {...props}
      ref={ref}
      className={joinClasses("glossy-sidebar-group-label", className)}
      data-slot="sidebar-group-label"
    />
  );
});

export const SidebarGroupAction = React.forwardRef<
  HTMLButtonElement,
  SidebarGroupActionProps
>(function SidebarGroupAction({ className, type = "button", ...props }, ref) {
  return (
    <button
      {...props}
      ref={ref}
      className={joinClasses("glossy-sidebar-group-action", className)}
      data-slot="sidebar-group-action"
      type={type}
    />
  );
});

export const SidebarMenu = React.forwardRef<
  HTMLUListElement,
  SidebarMenuProps
>(function SidebarMenu({ className, ...props }, ref) {
  return (
    <ul
      {...props}
      ref={ref}
      className={joinClasses("glossy-sidebar-menu", className)}
      data-slot="sidebar-menu"
    />
  );
});

export const SidebarMenuItem = React.forwardRef<
  HTMLLIElement,
  SidebarMenuItemProps
>(function SidebarMenuItem({ className, ...props }, ref) {
  return (
    <li
      {...props}
      ref={ref}
      className={joinClasses("glossy-sidebar-menu-item", className)}
      data-slot="sidebar-menu-item"
    />
  );
});

export const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  SidebarMenuButtonProps
>(function SidebarMenuButton(
  {
    asChild = false,
    children,
    className,
    closeOnSelect = true,
    disabled = false,
    isActive = false,
    onClick,
    size = "default",
    tooltip,
    tooltipSide,
    type = "button",
    ...props
  },
  ref,
) {
  const { isMobile, setOpenMobile, state } = useSidebarContext();
  const side = React.useContext(SidebarSideContext);
  const Component = asChild ? Slot : "button";
  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    if (disabled && asChild) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    onClick?.(event);
    if (closeOnSelect && isMobile && !event.defaultPrevented) {
      setOpenMobile(false);
    }
  };
  const button = (
    <Component
      {...props}
      ref={ref}
      aria-current={isActive ? "page" : props["aria-current"]}
      aria-label={
        props["aria-label"] ??
        (typeof tooltip === "string" ? tooltip : undefined)
      }
      aria-disabled={asChild && disabled ? true : props["aria-disabled"]}
      className={joinClasses(
        "glossy-sidebar-menu-button",
        className,
      )}
      data-active={isActive ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      data-size={size}
      data-slot="sidebar-menu-button"
      disabled={!asChild ? disabled : undefined}
      onClick={handleClick}
      tabIndex={asChild && disabled ? -1 : props.tabIndex}
      type={!asChild ? type : undefined}
    >
      {children}
    </Component>
  );

  if (!tooltip || state !== "collapsed" || isMobile) {
    return button;
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side={tooltipSide ?? (side === "left" ? "right" : "left")}>
        {tooltip}
      </TooltipContent>
    </Tooltip>
  );
});

export const SidebarMenuAction = React.forwardRef<
  HTMLButtonElement,
  SidebarMenuActionProps
>(function SidebarMenuAction(
  { className, showOnHover = false, type = "button", ...props },
  ref,
) {
  return (
    <button
      {...props}
      ref={ref}
      className={joinClasses("glossy-sidebar-menu-action", className)}
      data-show-on-hover={showOnHover ? "true" : undefined}
      data-slot="sidebar-menu-action"
      type={type}
    />
  );
});

export const SidebarMenuBadge = React.forwardRef<
  HTMLSpanElement,
  SidebarMenuBadgeProps
>(function SidebarMenuBadge({ className, ...props }, ref) {
  return (
    <span
      {...props}
      ref={ref}
      className={joinClasses("glossy-sidebar-menu-badge", className)}
      data-slot="sidebar-menu-badge"
    />
  );
});

export const SidebarMenuSkeleton = React.forwardRef<
  HTMLDivElement,
  SidebarMenuSkeletonProps
>(function SidebarMenuSkeleton(
  { className, showIcon = true, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      aria-hidden="true"
      className={joinClasses("glossy-sidebar-menu-skeleton", className)}
      data-slot="sidebar-menu-skeleton"
    >
      {showIcon ? <span className="glossy-sidebar-skeleton-icon" /> : null}
      <span className="glossy-sidebar-skeleton-label" />
    </div>
  );
});

export const SidebarMenuSub = React.forwardRef<
  HTMLUListElement,
  SidebarMenuSubProps
>(function SidebarMenuSub({ className, ...props }, ref) {
  return (
    <ul
      {...props}
      ref={ref}
      className={joinClasses("glossy-sidebar-menu-sub", className)}
      data-slot="sidebar-menu-sub"
    />
  );
});

export const SidebarMenuSubItem = React.forwardRef<
  HTMLLIElement,
  SidebarMenuSubItemProps
>(function SidebarMenuSubItem({ className, ...props }, ref) {
  return (
    <li
      {...props}
      ref={ref}
      className={joinClasses("glossy-sidebar-menu-sub-item", className)}
      data-slot="sidebar-menu-sub-item"
    />
  );
});

export const SidebarMenuSubButton = React.forwardRef<
  HTMLButtonElement,
  SidebarMenuSubButtonProps
>(function SidebarMenuSubButton(
  {
    asChild = false,
    children,
    className,
    closeOnSelect = true,
    disabled = false,
    isActive = false,
    onClick,
    type = "button",
    ...props
  },
  ref,
) {
  const { isMobile, setOpenMobile } = useSidebarContext();
  const Component = asChild ? Slot : "button";
  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    if (disabled && asChild) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    onClick?.(event);
    if (closeOnSelect && isMobile && !event.defaultPrevented) {
      setOpenMobile(false);
    }
  };

  return (
    <Component
      {...props}
      ref={ref}
      aria-current={isActive ? "page" : props["aria-current"]}
      aria-disabled={asChild && disabled ? true : props["aria-disabled"]}
      className={joinClasses("glossy-sidebar-menu-sub-button", className)}
      data-active={isActive ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      data-slot="sidebar-menu-sub-button"
      disabled={!asChild ? disabled : undefined}
      onClick={handleClick}
      tabIndex={asChild && disabled ? -1 : props.tabIndex}
      type={!asChild ? type : undefined}
    >
      {children}
    </Component>
  );
});

export const SidebarTrigger = React.forwardRef<
  HTMLButtonElement,
  SidebarTriggerProps
>(function SidebarTrigger(
  { children, className, disabled, onClick, type = "button", ...props },
  ref,
) {
  const { collapsible, isMobile, open, openMobile, toggleSidebar } =
    useSidebarContext();
  const expanded =
    !isMobile && collapsible === "none" ? true : isMobile ? openMobile : open;
  const isDisabled = disabled || (!isMobile && collapsible === "none");

  const trigger = (
    <button
      {...props}
      ref={ref}
      aria-expanded={expanded}
      aria-label={props["aria-label"] ?? "Toggle sidebar"}
      className={joinClasses("glossy-sidebar-trigger", className)}
      data-slot="sidebar-trigger"
      disabled={isDisabled}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && !isMobile) {
          toggleSidebar();
        }
      }}
      type={type}
    >
      {children}
    </button>
  );

  return isMobile ? (
    <SheetTrigger asChild>{trigger}</SheetTrigger>
  ) : (
    trigger
  );
});

export const SidebarRail = React.forwardRef<
  HTMLButtonElement,
  SidebarRailProps
>(function SidebarRail(
  { className, disabled, onClick, type = "button", ...props },
  ref,
) {
  const { collapsible, isMobile, open, openMobile, toggleSidebar } =
    useSidebarContext();
  const expanded =
    !isMobile && collapsible === "none" ? true : isMobile ? openMobile : open;
  const isDisabled = disabled || (!isMobile && collapsible === "none");

  return (
    <button
      {...props}
      ref={ref}
      aria-expanded={expanded}
      aria-label={props["aria-label"] ?? "Toggle sidebar"}
      className={joinClasses("glossy-sidebar-rail", className)}
      data-slot="sidebar-rail"
      disabled={isDisabled}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          toggleSidebar();
        }
      }}
      type={type}
    />
  );
});

export const SidebarInset = React.forwardRef<
  HTMLElement,
  SidebarInsetProps
>(function SidebarInset({ className, ...props }, ref) {
  return (
    <main
      {...props}
      ref={ref}
      className={joinClasses("glossy-sidebar-inset", className)}
      data-slot="sidebar-inset"
    />
  );
});
