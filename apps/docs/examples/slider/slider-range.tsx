import { Slider } from "@glossy-ui/react";

export function SliderRange() {
  return (
    <Slider
      defaultValue={[20, 80]}
      minStepsBetweenThumbs={5}
      step={1}
      thumbLabels={["Minimum price", "Maximum price"]}
    />
  );
}
