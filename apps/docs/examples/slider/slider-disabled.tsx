import { Slider } from "@glossy-ui/react";

export function SliderDisabled() {
  return <Slider aria-label="Disabled volume" defaultValue={[45]} disabled />;
}
