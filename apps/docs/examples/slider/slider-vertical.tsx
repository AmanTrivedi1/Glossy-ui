import { Slider } from "@glossy-ui/react";

export function SliderVertical() {
  return (
    <Slider
      aria-label="Vertical volume"
      className="mx-auto"
      defaultValue={[65]}
      orientation="vertical"
    />
  );
}
