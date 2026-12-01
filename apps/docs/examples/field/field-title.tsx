import {
  Field,
  FieldContent,
  FieldDescription,
  FieldTitle,
  Input,
} from "@glossy-ui/react";

export function FieldTitleExample() {
  return (
    <Field className="max-w-sm" orientation="horizontal">
      <FieldContent>
        <FieldTitle>Account notifications</FieldTitle>
        <FieldDescription id="field-title-description">
          Receive account activity updates by email.
        </FieldDescription>
      </FieldContent>
      <Input
        aria-describedby="field-title-description"
        aria-label="Enable account notifications"
        defaultChecked
        name="notifications"
        type="checkbox"
      />
    </Field>
  );
}
