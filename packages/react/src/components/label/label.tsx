import {
  forwardRef,
  type ComponentPropsWithoutRef,
} from "react";

export type LabelProps = ComponentPropsWithoutRef<"label">;

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  function Label({ className, ...props }, ref) {
    return (
      <label
        {...props}
        ref={ref}
        className={[
          "cursor-pointer text-glossy-sm font-medium text-glossy-foreground",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        data-slot="label"
      />
    );
  },
);
