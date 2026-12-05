import { Checkbox, Label } from "@glossy-ui/react";

export function LabelBasic() {
  return (
    <div className="flex items-center gap-glossy-3">
      <Checkbox id="label-terms" name="terms" />
      <Label htmlFor="label-terms">Accept terms and conditions</Label>
    </div>
  );
}
