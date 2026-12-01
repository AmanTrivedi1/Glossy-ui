import { Field, FieldLabel, Input } from "@glossy-ui/react";

export function InputDisabled() {
  return (
    <Field className="max-w-sm" data-disabled>
      <FieldLabel htmlFor="disabled-account-id">Account ID</FieldLabel>
      <Input
        defaultValue="acct_4829"
        disabled
        id="disabled-account-id"
      />
    </Field>
  );
}
