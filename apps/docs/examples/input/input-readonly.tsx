import { Field, FieldDescription, FieldLabel, Input } from "@glossy-ui/react";

export function InputReadonly() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="readonly-reference">Generated reference</FieldLabel>
      <Input
        defaultValue="GLS-2025-0418"
        id="readonly-reference"
        readOnly
        aria-describedby="reference-help"
      />
      <FieldDescription id="reference-help">
        This value can be selected and submitted, but not edited.
      </FieldDescription>
    </Field>
  );
}
