import { Field, FieldGroup, FieldLabel, Input } from "@glossy-ui/react";

export function InputAutocomplete() {
  return (
    <form className="w-full max-w-sm">
      <FieldGroup
        className="max-w-sm"
        style={{ gap: "var(--glossy-space-4)" }}
      >
        <Field>
          <FieldLabel htmlFor="autocomplete-name">Name</FieldLabel>
          <Input
            autoComplete="name"
            id="autocomplete-name"
            name="name"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="autocomplete-email">Email</FieldLabel>
          <Input
            autoComplete="email"
            id="autocomplete-email"
            name="email"
            type="email"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="autocomplete-password">New password</FieldLabel>
          <Input
            autoComplete="new-password"
            id="autocomplete-password"
            name="newPassword"
            type="password"
          />
        </Field>
      </FieldGroup>
    </form>
  );
}
