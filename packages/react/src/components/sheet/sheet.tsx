"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from "react";

export type SheetSide = "top" | "right" | "bottom" | "left";
export type SheetSize = "sm" | "md" | "lg" | "full";

export type SheetProps = {
  children?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export type SheetTriggerProps = ComponentPropsWithoutRef<"button"> & {
  asChild?: boolean;
};

export type SheetCloseProps = ComponentPropsWithoutRef<"button"> & {
  asChild?: boolean;
};

type SheetContentStyle = CSSProperties & {
  "--glossy-sheet-size"?: string;
};

export type SheetContentProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "style"
> & {
  side?: SheetSide;
  size?: SheetSize;
  showCloseButton?: boolean;
  overlayClassName?: string;
  style?: SheetContentStyle;
};

export type SheetHeaderProps = ComponentPropsWithoutRef<"div">;
export type SheetTitleProps = ComponentPropsWithoutRef<"h2">;
export type SheetDescriptionProps = ComponentPropsWithoutRef<"p">;
export type SheetFooterProps = ComponentPropsWithoutRef<"div">;

const sizeValues: Record<SheetSize, string> = {
  sm: "24rem",
  md: "32rem",
  lg: "40rem",
  full: "100dvh",
};

const sideClasses: Record<SheetSide, string> = {
  top: "inset-x-0 top-0",
  right: "inset-y-0 right-0",
  bottom: "inset-x-0 bottom-0",
  left: "inset-y-0 left-0",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export function Sheet({
  children,
  open,
  defaultOpen,
  onOpenChange,
}: SheetProps) {
  return (
    <DialogPrimitive.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      {children}
    </DialogPrimitive.Root>
  );
}

export const SheetTrigger = forwardRef<HTMLButtonElement, SheetTriggerProps>(
  function SheetTrigger({ className, ...props }, ref) {
    return (
      <DialogPrimitive.Trigger
        {...props}
        ref={ref}
        className={joinClasses(
          "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus",
          className,
        )}
        data-slot="sheet-trigger"
      />
    );
  },
);

export const SheetContent = forwardRef<HTMLDivElement, SheetContentProps>(
  function SheetContent(
    {
      children,
      className,
      side = "right",
      size = "md",
      showCloseButton = true,
      overlayClassName,
      style,
      ...props
    },
    ref,
  ) {
    return (
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={joinClasses("glossy-sheet-overlay", overlayClassName)}
          data-slot="sheet-overlay"
        />
        <DialogPrimitive.Content
          {...props}
          ref={ref}
          className={joinClasses(
            "glossy-sheet-content glossy-glass fixed z-[101] flex flex-col gap-glossy-4 overflow-y-auto overscroll-contain p-glossy-6 text-glossy-foreground outline-none",
            sideClasses[side],
            className,
          )}
          data-side={side}
          data-size={size}
          data-slot="sheet-content"
          style={{
            "--glossy-sheet-size": sizeValues[size],
            ...style,
          }}
        >
          {children}
          {showCloseButton ? (
            <DialogPrimitive.Close asChild>
              <button
                aria-label="Close sheet"
                className="absolute end-glossy-4 top-glossy-4 z-10 grid size-9 place-items-center rounded-glossy-full border border-glossy-border bg-glossy-surface text-glossy-foreground transition-colors hover:bg-glossy-surface-raised focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus motion-reduce:transition-none"
                data-slot="sheet-close-button"
                type="button"
              >
                <svg
                  aria-hidden="true"
                  className="size-4"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m6 6 12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </button>
            </DialogPrimitive.Close>
          ) : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    );
  },
);

export const SheetHeader = forwardRef<HTMLDivElement, SheetHeaderProps>(
  function SheetHeader({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "flex flex-col gap-glossy-2 pe-12",
          className,
        )}
        data-slot="sheet-header"
      />
    );
  },
);

export const SheetTitle = forwardRef<HTMLHeadingElement, SheetTitleProps>(
  function SheetTitle({ className, ...props }, ref) {
    return (
      <DialogPrimitive.Title
        {...props}
        ref={ref}
        className={joinClasses(
          "text-glossy-xl font-semibold leading-tight tracking-tight",
          className,
        )}
        data-slot="sheet-title"
      />
    );
  },
);

export const SheetDescription = forwardRef<
  HTMLParagraphElement,
  SheetDescriptionProps
>(function SheetDescription({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Description
      {...props}
      ref={ref}
      className={joinClasses(
        "text-glossy-sm leading-relaxed text-glossy-foreground/75",
        className,
      )}
      data-slot="sheet-description"
    />
  );
});

export const SheetFooter = forwardRef<HTMLDivElement, SheetFooterProps>(
  function SheetFooter({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "mt-auto flex flex-col-reverse gap-glossy-2 sm:flex-row sm:justify-end",
          className,
        )}
        data-slot="sheet-footer"
      />
    );
  },
);

export const SheetClose = forwardRef<HTMLButtonElement, SheetCloseProps>(
  function SheetClose({ className, ...props }, ref) {
    return (
      <DialogPrimitive.Close
        {...props}
        ref={ref}
        className={joinClasses(
          "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus",
          className,
        )}
        data-slot="sheet-close"
      />
    );
  },
);
