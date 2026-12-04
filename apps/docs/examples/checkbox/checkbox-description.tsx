import { Checkbox, FieldDescription, FieldLabel } from "@glossy-ui/react";

export function CheckboxDescription() {
  return (
    <div className="flex items-start gap-glossy-3">
      <Checkbox
        aria-describedby="newsletter-description"
        id="newsletter"
        name="newsletter"
        value="subscribed"
      />
      <div className="grid gap-glossy-1">
        <FieldLabel htmlFor="newsletter">Send me the monthly digest</FieldLabel>
        <FieldDescription id="newsletter-description">
          A short collection of product updates and design notes.
        </FieldDescription>
      </div>
    </div>
  );
}
