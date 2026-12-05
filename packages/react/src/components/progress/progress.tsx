"use client";

import * as ProgressPrimitive from "@radix-ui/react-progress";
import {
  createContext,
  forwardRef,
  useContext,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";

export type ProgressProps = ComponentPropsWithoutRef<
  typeof ProgressPrimitive.Root
>;
export type ProgressTrackProps = ComponentPropsWithoutRef<"div">;
export type ProgressIndicatorProps = ComponentPropsWithoutRef<
  typeof ProgressPrimitive.Indicator
>;
export type ProgressLabelProps = ComponentPropsWithoutRef<"span">;
export type ProgressValueProps = ComponentPropsWithoutRef<"span">;

type ProgressContextValue = {
  max: number;
  value: number | null;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

function useProgressContext(componentName: string) {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error(`${componentName} must be used within Progress.`);
  }
  return context;
}

function joinClasses(...classNames: Array<string | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

export const Progress = forwardRef<
  ComponentRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(function Progress({ children, className, max = 100, value = null, ...props }, ref) {
  const normalizedMax =
    Number.isFinite(max) && max > 0 ? max : 100;
  const normalizedValue =
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= normalizedMax
      ? value
      : null;

  return (
    <ProgressContext.Provider value={{ max: normalizedMax, value: normalizedValue }}>
      <ProgressPrimitive.Root
        {...props}
        ref={ref}
        className={joinClasses("grid w-full gap-glossy-2", className)}
        data-slot="progress"
        max={max}
        value={value}
      >
        {children ?? (
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        )}
      </ProgressPrimitive.Root>
    </ProgressContext.Provider>
  );
});

export const ProgressTrack = forwardRef<HTMLDivElement, ProgressTrackProps>(
  function ProgressTrack({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "relative h-2.5 w-full overflow-hidden rounded-full bg-glossy-surface",
          className,
        )}
        data-slot="progress-track"
      />
    );
  },
);

export const ProgressIndicator = forwardRef<
  ComponentRef<typeof ProgressPrimitive.Indicator>,
  ProgressIndicatorProps
>(function ProgressIndicator({ className, style, ...props }, ref) {
  const { max, value } = useProgressContext("ProgressIndicator");

  return (
    <ProgressPrimitive.Indicator
      {...props}
      ref={ref}
      className={joinClasses(
        "block h-full w-full rounded-full bg-glossy-primary origin-left transition-transform duration-300 motion-reduce:transition-none rtl:origin-right data-[state=indeterminate]:animate-pulse",
        className,
      )}
      data-slot="progress-indicator"
      style={{
        ...style,
        transform:
          value === null ? style?.transform : `scaleX(${value / max})`,
        width: value === null ? "35%" : "100%",
      }}
    />
  );
});

export const ProgressLabel = forwardRef<HTMLSpanElement, ProgressLabelProps>(
  function ProgressLabel({ className, ...props }, ref) {
    return (
      <span
        {...props}
        ref={ref}
        className={joinClasses(
          "text-glossy-sm font-medium text-glossy-foreground",
          className,
        )}
        data-slot="progress-label"
      />
    );
  },
);

export const ProgressValue = forwardRef<HTMLSpanElement, ProgressValueProps>(
  function ProgressValue({ children, className, ...props }, ref) {
    const { max, value } = useProgressContext("ProgressValue");
    const displayValue =
      children ??
      (value === null ? "" : `${Math.round((value / max) * 100)}%`);

    return (
      <span
        {...props}
        ref={ref}
        className={joinClasses(
          "text-glossy-xs tabular-nums text-glossy-foreground/70",
          className,
        )}
        data-slot="progress-value"
      >
        {displayValue}
      </span>
    );
  },
);
