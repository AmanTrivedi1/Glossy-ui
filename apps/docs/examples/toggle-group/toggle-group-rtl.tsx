import { ToggleGroup, ToggleGroupItem } from "@glossy-ui/react";

export function ToggleGroupRtl() {
  return (
    <ToggleGroup
      aria-label="محاذاة النص"
      defaultValue="right"
      dir="rtl"
      type="single"
      variant="outline"
    >
      <ToggleGroupItem value="right">يمين</ToggleGroupItem>
      <ToggleGroupItem value="center">وسط</ToggleGroupItem>
      <ToggleGroupItem value="left">يسار</ToggleGroupItem>
    </ToggleGroup>
  );
}
