import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
} from "@glossy-ui/react";

export function FieldSetExample() {
  return (
    <FieldSet className="max-w-xl">
      <FieldLegend>Contact details</FieldLegend>
      <FieldDescription>
        Choose how we can reach you about your account.
      </FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="field-set-name">Name</FieldLabel>
          <Input autoComplete="name" id="field-set-name" name="name" />
        </Field>
        <Field>
          <FieldLabel htmlFor="field-set-email">Email</FieldLabel>
          <Input
            autoComplete="email"
            id="field-set-email"
            name="email"
            type="email"
          />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}
