import {
  Field,
  FieldDescription,
  FieldLabel,
  Textarea,
} from "@glossy-ui/react";

export function TextareaField() {
  return (
    <Field className="max-w-md">
      <FieldLabel htmlFor="textarea-field-message">Message</FieldLabel>
      <Textarea
        id="textarea-field-message"
        name="message"
        placeholder="Share your thoughts..."
        rows={4}
      />
      <FieldDescription>Enter the details you want to share.</FieldDescription>
    </Field>
  );
}
