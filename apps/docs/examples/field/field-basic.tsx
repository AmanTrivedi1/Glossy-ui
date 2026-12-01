import { Field, FieldDescription, FieldLabel, Input } from "@glossy-ui/react";

export function FieldBasic() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="field-username">Username</FieldLabel>
      <Input
        aria-describedby="field-username-description"
        id="field-username"
        name="username"
        placeholder="Choose a username"
      />
      <FieldDescription id="field-username-description">
        Use a unique name that is easy to remember.
      </FieldDescription>
    </Field>
  );
}
