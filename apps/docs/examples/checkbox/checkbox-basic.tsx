import { Checkbox, FieldLabel } from "@glossy-ui/react";

export function CheckboxBasic() {
  return (
    <div className="flex items-center gap-glossy-3">
      <Checkbox id="usage-policy" name="usagePolicy" value="accepted" />
      <FieldLabel htmlFor="usage-policy">
        I agree to the updated usage policy
      </FieldLabel>
    </div>
  );
}
