import { Field, FieldLabel, Input } from "@glossy-ui/react";

export function InputBasic() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="basic-email">Email address</FieldLabel>
      <Input
        autoComplete="email"
        id="basic-email"
        name="email"
        placeholder="you@example.com"
        type="email"
      />
    </Field>
  );
}
