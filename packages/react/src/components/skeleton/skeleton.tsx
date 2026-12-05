import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";

export type SkeletonProps = ComponentPropsWithoutRef<"div">;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  function Skeleton({ "aria-hidden": ariaHidden, className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        aria-hidden={ariaHidden ?? true}
        className={joinClasses(
          "animate-pulse rounded-glossy-md bg-glossy-foreground/10 motion-reduce:animate-none",
          className,
        )}
        data-slot="skeleton"
      />
    );
  },
);
