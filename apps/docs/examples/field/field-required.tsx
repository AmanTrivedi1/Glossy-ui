import {
  Field,
  FieldDescription,
  FieldLabel,
  Input,
} from "@glossy-ui/react";

export function FieldRequired() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="field-required-name">
        Display name <span aria-hidden="true"> (required)</span>
      </FieldLabel>
      <Input
        aria-describedby="field-required-name-description"
        autoComplete="name"
        id="field-required-name"
        name="displayName"
        required
      />
      <FieldDescription id="field-required-name-description">
        This name will be visible to other people.
      </FieldDescription>
    </Field>
  );
}
