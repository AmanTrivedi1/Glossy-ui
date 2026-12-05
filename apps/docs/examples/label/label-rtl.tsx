import { Checkbox, Label } from "@glossy-ui/react";

export function LabelRtl() {
  return (
    <div dir="rtl" className="flex items-center gap-glossy-3">
      <Checkbox id="label-terms-rtl" name="terms" />
      <Label htmlFor="label-terms-rtl">قبول الشروط والأحكام</Label>
    </div>
  );
}
