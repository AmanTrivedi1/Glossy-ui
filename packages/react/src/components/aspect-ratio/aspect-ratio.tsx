import {
  forwardRef,
  type ComponentPropsWithoutRef,
} from "react";

export type AspectRatioProps = ComponentPropsWithoutRef<"div"> & {
  ratio: number;
};

export const AspectRatio = forwardRef<HTMLDivElement, AspectRatioProps>(
  function AspectRatio({ children, className, ratio, style, ...props }, ref) {
    if (!Number.isFinite(ratio) || ratio <= 0) {
      throw new RangeError("AspectRatio requires a positive, finite ratio.");
    }

    return (
      <div
        {...props}
        ref={ref}
        className={[
          "relative w-full overflow-hidden",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        data-slot="aspect-ratio"
        style={{ ...style, aspectRatio: ratio }}
      >
        <div className="absolute inset-0" data-slot="aspect-ratio-content">
          {children}
        </div>
      </div>
    );
  },
);
