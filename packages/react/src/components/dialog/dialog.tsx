"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from "react";

export type DialogSize = "sm" | "md" | "lg" | "xl" | "full";
export type DialogProps = Omit<
  ComponentPropsWithoutRef<typeof DialogPrimitive.Root>,
  "modal"
>;
export type DialogTriggerProps = ComponentPropsWithoutRef<
  typeof DialogPrimitive.Trigger
>;
export type DialogCloseProps = ComponentPropsWithoutRef<
  typeof DialogPrimitive.Close
>;
export type DialogPortalProps = ComponentPropsWithoutRef<
  typeof DialogPrimitive.Portal
>;
export type DialogOverlayProps = ComponentPropsWithoutRef<
  typeof DialogPrimitive.Overlay
>;
export type DialogHeaderProps = ComponentPropsWithoutRef<"div">;
export type DialogTitleProps = ComponentPropsWithoutRef<
  typeof DialogPrimitive.Title
>;
export type DialogDescriptionProps = ComponentPropsWithoutRef<
  typeof DialogPrimitive.Description
>;
export type DialogFooterProps = ComponentPropsWithoutRef<"div">;

type DialogContentStyle = CSSProperties & {
  "--glossy-dialog-size"?: string;
};

export type DialogContentProps = Omit<
  ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
  "style"
> & {
  showCloseButton?: boolean;
  size?: DialogSize;
  style?: DialogContentStyle;
};

const sizeValues: Record<DialogSize, string> = {
  sm: "24rem",
  md: "32rem",
  lg: "48rem",
  xl: "64rem",
  full: "100vw",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export function Dialog({ children, ...props }: DialogProps) {
  return (
    <DialogPrimitive.Root {...props} modal>
      {children}
    </DialogPrimitive.Root>
  );
}

export const DialogTrigger = forwardRef<
  HTMLButtonElement,
  DialogTriggerProps
>(function DialogTrigger({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Trigger
      {...props}
      ref={ref}
      className={joinClasses(
        "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus",
        className,
      )}
      data-slot="dialog-trigger"
    />
  );
});

export function DialogPortal({ children, ...props }: DialogPortalProps) {
  return (
    <DialogPrimitive.Portal {...props}>
      {children}
    </DialogPrimitive.Portal>
  );
}

export const DialogOverlay = forwardRef<HTMLDivElement, DialogOverlayProps>(
  function DialogOverlay({ className, ...props }, ref) {
    return (
      <DialogPrimitive.Overlay
        {...props}
        ref={ref}
        className={joinClasses("glossy-dialog-overlay", className)}
        data-slot="dialog-overlay"
      />
    );
  },
);

export const DialogContent = forwardRef<
  HTMLDivElement,
  DialogContentProps
>(function DialogContent(
  {
    children,
    className,
    showCloseButton = true,
    size = "md",
    style,
    ...props
  },
  ref,
) {
  return (
    <DialogPrimitive.Content
      {...props}
      ref={ref}
      aria-modal="true"
      className={joinClasses("glossy-glass glossy-dialog-content", className)}
      data-size={size}
      data-slot="dialog-content"
      style={{
        "--glossy-dialog-size": sizeValues[size],
        ...style,
      }}
    >
      {children}
      {showCloseButton ? (
        <DialogClose asChild>
          <button
            aria-label="Close dialog"
            className="glossy-dialog-close-button"
            data-slot="dialog-close-button"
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
        </DialogClose>
      ) : null}
    </DialogPrimitive.Content>
  );
});

export const DialogHeader = forwardRef<HTMLDivElement, DialogHeaderProps>(
  function DialogHeader({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses("glossy-dialog-header", className)}
        data-slot="dialog-header"
      />
    );
  },
);

export const DialogTitle = forwardRef<
  HTMLHeadingElement,
  DialogTitleProps
>(function DialogTitle({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Title
      {...props}
      ref={ref}
      className={joinClasses("glossy-dialog-title", className)}
      data-slot="dialog-title"
    />
  );
});

export const DialogDescription = forwardRef<
  HTMLParagraphElement,
  DialogDescriptionProps
>(function DialogDescription({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Description
      {...props}
      ref={ref}
      className={joinClasses("glossy-dialog-description", className)}
      data-slot="dialog-description"
    />
  );
});

export const DialogFooter = forwardRef<HTMLDivElement, DialogFooterProps>(
  function DialogFooter({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses("glossy-dialog-footer", className)}
        data-slot="dialog-footer"
      />
    );
  },
);

export const DialogClose = forwardRef<HTMLButtonElement, DialogCloseProps>(
  function DialogClose({ className, ...props }, ref) {
    return (
      <DialogPrimitive.Close
        {...props}
        ref={ref}
        className={joinClasses(
          "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus",
          className,
        )}
        data-slot="dialog-close"
      />
    );
  },
);
