import { Slider } from "@glossy-ui/react";

export function SliderRtl() {
  return (
    <div dir="rtl" className="w-full max-w-sm">
      <Slider aria-label="RTL balance" defaultValue={[35]} dir="rtl" />
    </div>
  );
}
