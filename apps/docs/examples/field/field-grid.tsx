import {
  Field,
  FieldGroup,
  FieldLabel,
  Input,
} from "@glossy-ui/react";

export function FieldGrid() {
  return (
    <FieldGroup className="grid max-w-xl grid-cols-1 gap-glossy-4 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="field-grid-first">First name</FieldLabel>
        <Input autoComplete="given-name" id="field-grid-first" />
      </Field>
      <Field>
        <FieldLabel htmlFor="field-grid-last">Last name</FieldLabel>
        <Input autoComplete="family-name" id="field-grid-last" />
      </Field>
      <Field className="sm:col-span-2">
        <FieldLabel htmlFor="field-grid-email">Email</FieldLabel>
        <Input autoComplete="email" id="field-grid-email" type="email" />
      </Field>
    </FieldGroup>
  );
}
