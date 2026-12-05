import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";

export type SpinnerProps = ComponentPropsWithoutRef<"svg">;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Spinner = forwardRef<SVGSVGElement, SpinnerProps>(
  function Spinner(
    {
      "aria-label": ariaLabel = "Loading",
      className,
      fill = "none",
      role = "status",
      viewBox = "0 0 24 24",
      ...props
    },
    ref,
  ) {
    return (
      <svg
        {...props}
        ref={ref}
        aria-label={ariaLabel}
        className={joinClasses(
          "size-4 shrink-0 animate-spin text-current motion-reduce:animate-none",
          className,
        )}
        data-slot="spinner"
        fill={fill}
        focusable="false"
        role={role}
        viewBox={viewBox}
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          d="M12 2a10 10 0 0 1 10 10"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="4"
        />
      </svg>
    );
  },
);
