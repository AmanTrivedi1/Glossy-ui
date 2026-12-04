import { Slider } from "@glossy-ui/react";

export function SliderMultiple() {
  return (
    <Slider
      defaultValue={[10, 40, 70]}
      thumbLabels={["Low point", "Middle point", "High point"]}
    />
  );
}
