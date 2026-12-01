import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  Input,
} from "@glossy-ui/react";

export function FieldHorizontal() {
  return (
    <Field className="max-w-xl" orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="field-horizontal-email">
          Email updates
        </FieldLabel>
        <FieldDescription id="field-horizontal-email-description">
          Send occasional product announcements.
        </FieldDescription>
      </FieldContent>
      <Input
        aria-describedby="field-horizontal-email-description"
        className="max-w-xs"
        id="field-horizontal-email"
        name="email"
        type="email"
      />
    </Field>
  );
}
