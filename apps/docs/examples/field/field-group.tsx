import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  Input,
} from "@glossy-ui/react";

export function FieldGroupExample() {
  return (
    <FieldGroup className="max-w-sm">
      <Field>
        <FieldLabel htmlFor="field-group-name">Name</FieldLabel>
        <Input
          autoComplete="name"
          id="field-group-name"
          name="name"
          placeholder="Jordan Lee"
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="field-group-email">Email</FieldLabel>
        <Input
          aria-describedby="field-group-email-description"
          autoComplete="email"
          id="field-group-email"
          name="email"
          placeholder="name@example.com"
          type="email"
        />
        <FieldDescription id="field-group-email-description">
          We will send updates to this address.
        </FieldDescription>
      </Field>
    </FieldGroup>
  );
}
