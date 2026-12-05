import {
  Field,
  FieldDescription,
  Input,
  Label,
} from "@glossy-ui/react";

export function LabelInField() {
  return (
    <Field className="max-w-sm">
      <Label htmlFor="label-email">Email address</Label>
      <Input
        aria-describedby="label-email-description"
        autoComplete="email"
        id="label-email"
        name="email"
        placeholder="you@example.com"
        type="email"
      />
      <FieldDescription id="label-email-description">
        We use this address for account updates.
      </FieldDescription>
    </Field>
  );
}
