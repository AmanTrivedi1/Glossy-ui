import {
  forwardRef,
  type ComponentPropsWithoutRef,
} from "react";

export type SeparatorOrientation = "horizontal" | "vertical";

export type SeparatorProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "aria-orientation" | "role"
> & {
  decorative?: boolean;
  orientation?: SeparatorOrientation;
};

const orientationClasses: Record<SeparatorOrientation, string> = {
  horizontal: "h-px w-full shrink-0",
  vertical: "h-full w-px shrink-0 self-stretch",
};

export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(
  function Separator(
    {
      "aria-hidden": ariaHidden,
      className,
      decorative = true,
      orientation = "horizontal",
      ...props
    },
    ref,
  ) {
    return (
      <div
        {...props}
        ref={ref}
        aria-hidden={decorative ? true : ariaHidden}
        aria-orientation={decorative ? undefined : orientation}
        className={[
          "bg-glossy-border",
          orientationClasses[orientation],
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        data-orientation={orientation}
        data-slot="separator"
        role={decorative ? "none" : "separator"}
      />
    );
  },
);
