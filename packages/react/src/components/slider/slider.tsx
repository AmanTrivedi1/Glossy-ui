import * as SliderPrimitive from "@radix-ui/react-slider";
import { forwardRef } from "react";

export type SliderProps = Omit<
  SliderPrimitive.SliderProps,
  "aria-describedby" | "aria-label" | "aria-labelledby"
> & {
  "aria-describedby"?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  thumbLabels?: readonly string[];
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Slider = forwardRef<HTMLSpanElement, SliderProps>(
  function Slider(
    {
      "aria-describedby": ariaDescribedBy,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      className,
      defaultValue,
      dir,
      max = 100,
      min = 0,
      minStepsBetweenThumbs = 0,
      orientation = "horizontal",
      preserveThumbOrder = true,
      step = 1,
      thumbLabels,
      value,
      ...props
    },
    ref,
  ) {
    const thumbCount = value?.length ?? defaultValue?.length ?? 1;
    const thumbIndexes = Array.from({ length: thumbCount }, (_, index) => index);

    return (
      <SliderPrimitive.Root
        {...props}
        ref={ref}
        className={joinClasses("glossy-slider", className)}
        defaultValue={defaultValue}
        dir={dir}
        data-slot="slider"
        max={max}
        min={min}
        minStepsBetweenThumbs={minStepsBetweenThumbs}
        orientation={orientation}
        preserveThumbOrder={preserveThumbOrder}
        step={step}
        value={value}
      >
        <SliderPrimitive.Track className="glossy-slider-track">
          <SliderPrimitive.Range className="glossy-slider-range" />
        </SliderPrimitive.Track>
        {thumbIndexes.map((index) => {
          const label =
            thumbLabels?.[index] ??
            (ariaLabel
              ? thumbCount === 1
                ? ariaLabel
                : `${ariaLabel} ${
                    thumbCount === 2
                      ? index === 0
                        ? "minimum"
                        : "maximum"
                      : index + 1
                  }`
              : undefined);
          const accessibleProps = {
            ...(ariaDescribedBy
              ? { "aria-describedby": ariaDescribedBy }
              : {}),
            ...(label ? { "aria-label": label } : {}),
            ...(ariaLabelledBy
              ? { "aria-labelledby": ariaLabelledBy }
              : {}),
          };

          return (
            <SliderPrimitive.Thumb
              {...accessibleProps}
              className="glossy-slider-thumb"
              key={index}
            />
          );
        })}
      </SliderPrimitive.Root>
    );
  },
);

Slider.displayName = "Slider";
