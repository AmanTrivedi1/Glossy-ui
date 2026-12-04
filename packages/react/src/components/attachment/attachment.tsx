import { Slot } from "@radix-ui/react-slot";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type MouseEventHandler,
} from "react";
import { Button, type ButtonProps } from "../button/index.js";

export type AttachmentState =
  | "idle"
  | "uploading"
  | "processing"
  | "error"
  | "done";
export type AttachmentSize = "default" | "sm" | "xs";
export type AttachmentOrientation = "horizontal" | "vertical";
export type AttachmentMediaVariant = "icon" | "image";

export type AttachmentProps = ComponentPropsWithoutRef<"div"> & {
  state?: AttachmentState;
  size?: AttachmentSize;
  orientation?: AttachmentOrientation;
};
export type AttachmentMediaProps = ComponentPropsWithoutRef<"div"> & {
  variant?: AttachmentMediaVariant;
};
export type AttachmentContentProps = ComponentPropsWithoutRef<"div">;
export type AttachmentTitleProps = ComponentPropsWithoutRef<"p">;
export type AttachmentDescriptionProps = ComponentPropsWithoutRef<"p">;
export type AttachmentActionsProps = ComponentPropsWithoutRef<"div">;
export type AttachmentActionProps = ButtonProps;
export type AttachmentTriggerProps = ComponentPropsWithoutRef<"button"> & {
  asChild?: boolean;
};
export type AttachmentGroupProps = ComponentPropsWithoutRef<"div">;

const stateClasses: Record<AttachmentState, string> = {
  idle: "border-glossy-border",
  uploading: "border-glossy-border",
  processing: "border-glossy-border",
  error: "border-glossy-danger/35 bg-glossy-danger/5",
  done: "border-glossy-border",
};

const sizeClasses: Record<AttachmentSize, string> = {
  default: "gap-glossy-3 rounded-glossy-lg p-glossy-3",
  sm: "gap-glossy-2 rounded-glossy-md p-glossy-2",
  xs: "gap-glossy-2 rounded-glossy-sm p-glossy-2 text-glossy-xs",
};

const orientationClasses: Record<AttachmentOrientation, string> = {
  horizontal: "flex-row items-center",
  vertical: "flex-col items-stretch",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Attachment = forwardRef<HTMLDivElement, AttachmentProps>(
  function Attachment(
    {
      className,
      orientation = "horizontal",
      size = "default",
      state = "done",
      ...props
    },
    ref,
  ) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "group/attachment relative isolate flex min-w-0 border bg-glossy-surface text-glossy-foreground",
          stateClasses[state],
          sizeClasses[size],
          orientationClasses[orientation],
          className,
        )}
        data-orientation={orientation}
        data-size={size}
        data-slot="attachment"
        data-state={state}
      />
    );
  },
);

export const AttachmentMedia = forwardRef<
  HTMLDivElement,
  AttachmentMediaProps
>(function AttachmentMedia({ className, variant = "icon", ...props }, ref) {
  return (
    <div
      {...props}
      ref={ref}
      className={joinClasses(
        "relative z-[1] grid size-11 shrink-0 place-items-center overflow-hidden rounded-glossy-md bg-glossy-surface-raised text-glossy-foreground/75 group-data-[size=sm]/attachment:size-9 group-data-[size=xs]/attachment:size-8 data-[variant=image]:aspect-video data-[variant=image]:bg-transparent data-[variant=image]:p-0 group-data-[orientation=vertical]/attachment:data-[variant=image]:h-auto group-data-[orientation=vertical]/attachment:data-[variant=image]:w-full [&>img]:block [&>img]:size-full [&>img]:object-cover [&_svg]:size-5 [&_svg]:shrink-0",
        className,
      )}
      data-slot="attachment-media"
      data-variant={variant}
    />
  );
});

export const AttachmentContent = forwardRef<
  HTMLDivElement,
  AttachmentContentProps
>(function AttachmentContent({ className, ...props }, ref) {
  return (
    <div
      {...props}
      ref={ref}
      className={joinClasses(
        "relative z-[1] grid min-w-0 flex-1 content-center gap-glossy-1",
        className,
      )}
      data-slot="attachment-content"
    />
  );
});

export const AttachmentTitle = forwardRef<
  HTMLParagraphElement,
  AttachmentTitleProps
>(function AttachmentTitle({ className, ...props }, ref) {
  return (
    <p
      {...props}
      ref={ref}
      className={joinClasses(
        "m-0 truncate text-glossy-sm font-medium leading-tight group-data-[state=uploading]/attachment:motion-safe:animate-pulse group-data-[state=processing]/attachment:motion-safe:animate-pulse",
        className,
      )}
      data-slot="attachment-title"
    />
  );
});

export const AttachmentDescription = forwardRef<
  HTMLParagraphElement,
  AttachmentDescriptionProps
>(function AttachmentDescription({ className, ...props }, ref) {
  return (
    <p
      {...props}
      ref={ref}
      className={joinClasses(
        "m-0 truncate text-glossy-xs leading-tight text-glossy-foreground/70",
        className,
      )}
      data-slot="attachment-description"
    />
  );
});

export const AttachmentActions = forwardRef<
  HTMLDivElement,
  AttachmentActionsProps
>(function AttachmentActions({ className, ...props }, ref) {
  return (
    <div
      {...props}
      ref={ref}
      className={joinClasses(
        "relative z-[1] flex shrink-0 items-center gap-glossy-2",
        className,
      )}
      data-slot="attachment-actions"
    />
  );
});

export function AttachmentAction({
  className,
  size = "sm",
  variant = "glass",
  ...props
}: AttachmentActionProps) {
  return (
    <Button
      {...props}
      className={joinClasses("relative z-10 shrink-0", className)}
      data-slot="attachment-action"
      size={size}
      variant={variant}
    />
  );
}

export const AttachmentTrigger = forwardRef<
  HTMLButtonElement,
  AttachmentTriggerProps
>(function AttachmentTrigger(
  {
    asChild = false,
    children,
    className,
    disabled = false,
    onClick,
    type = "button",
    ...props
  },
  ref,
) {
  const Component = asChild ? Slot : "button";
  const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    if (disabled && asChild) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    onClick?.(event);
  };

  return (
    <Component
      {...props}
      ref={ref}
      aria-disabled={asChild && disabled ? true : props["aria-disabled"]}
      className={joinClasses(
        "glossy-attachment-trigger absolute inset-0 z-0 rounded-[inherit] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus",
        className,
      )}
      data-slot="attachment-trigger"
      disabled={!asChild ? disabled : undefined}
      onClick={handleClick}
      tabIndex={asChild && disabled ? -1 : props.tabIndex}
      type={!asChild ? type : undefined}
    >
      {children}
    </Component>
  );
});

export const AttachmentGroup = forwardRef<
  HTMLDivElement,
  AttachmentGroupProps
>(function AttachmentGroup({ className, ...props }, ref) {
  return (
    <div
      {...props}
      ref={ref}
      className={joinClasses(
        "flex max-w-full snap-x snap-mandatory gap-glossy-3 overflow-x-auto overscroll-x-contain [scrollbar-width:thin] [mask-image:linear-gradient(to_right,transparent,black_1.25rem,black_calc(100%_-_1.25rem),transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_1.25rem,black_calc(100%_-_1.25rem),transparent)] [&>*]:w-72 [&>*]:max-w-[80vw] [&>*]:shrink-0 [&>*]:snap-start",
        className,
      )}
      data-slot="attachment-group"
    />
  );
});
