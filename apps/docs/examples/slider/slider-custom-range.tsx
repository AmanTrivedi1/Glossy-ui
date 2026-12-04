import { Slider } from "@glossy-ui/react";

export function SliderCustomRange() {
  return (
    <Slider
      aria-label="Temperature"
      defaultValue={[10]}
      max={40}
      min={-20}
      step={5}
    />
  );
}
