import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { Slot } from "@radix-ui/react-slot";

export type ButtonGroupOrientation = "horizontal" | "vertical";

export type ButtonGroupProps = ComponentPropsWithoutRef<"div"> & {
  orientation?: ButtonGroupOrientation;
};

export type ButtonGroupSeparatorProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "aria-orientation" | "role"
> & {
  orientation?: ButtonGroupOrientation;
};

export type ButtonGroupTextProps = ComponentPropsWithoutRef<"span"> & {
  asChild?: boolean;
};

const orientationClasses: Record<ButtonGroupOrientation, string> = {
  horizontal:
    "flex-row [&>*]:rounded-none [&>*:first-child]:rounded-s-glossy-full [&>*:last-child]:rounded-e-glossy-full [&>*+*]:-ms-px",
  vertical:
    "flex-col [&>*]:rounded-none [&>*:first-child]:rounded-t-glossy-full [&>*:last-child]:rounded-b-glossy-full [&>*+*]:-mt-px",
};

const separatorOrientationClasses: Record<ButtonGroupOrientation, string> = {
  horizontal: "h-px w-full",
  vertical: "w-px self-stretch",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(
  function ButtonGroup(
    {
      "aria-orientation": ariaOrientation,
      className,
      orientation = "horizontal",
      role,
      ...props
    },
    ref,
  ) {
    return (
      <div
        {...props}
        ref={ref}
        aria-orientation={ariaOrientation ?? orientation}
        className={joinClasses(
          "inline-flex w-fit max-w-full items-stretch gap-0 [&>*]:relative [&>*:focus-visible]:z-10",
          orientationClasses[orientation],
          className,
        )}
        data-orientation={orientation}
        data-slot="button-group"
        role={role ?? "group"}
      />
    );
  },
);

export const ButtonGroupSeparator = forwardRef<
  HTMLDivElement,
  ButtonGroupSeparatorProps
>(function ButtonGroupSeparator(
  { className, orientation = "vertical", ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      aria-orientation={orientation}
      className={joinClasses(
        "shrink-0 bg-glossy-border",
        separatorOrientationClasses[orientation],
        className,
      )}
      data-orientation={orientation}
      data-slot="button-group-separator"
      role="separator"
    />
  );
});

export const ButtonGroupText = forwardRef<
  HTMLSpanElement,
  ButtonGroupTextProps
>(function ButtonGroupText(
  { asChild = false, className, ...props },
  ref,
) {
  const Component = asChild ? Slot : "span";

  return (
    <Component
      {...props}
      ref={ref}
      className={joinClasses(
        "inline-flex min-h-glossy-control items-center border border-glossy-border bg-glossy-surface-raised px-glossy-3 p-glossy-2 text-glossy-sm text-glossy-foreground/75",
        className,
      )}
      data-slot="button-group-text"
    />
  );
});
