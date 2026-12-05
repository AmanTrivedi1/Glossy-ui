import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Textarea,
} from "@glossy-ui/react";

export function TextareaInvalid() {
  return (
    <Field className="max-w-md" data-invalid>
      <FieldLabel htmlFor="textarea-invalid-message">Message</FieldLabel>
      <Textarea
        aria-describedby="textarea-invalid-description textarea-invalid-error"
        aria-invalid="true"
        defaultValue="Too short"
        id="textarea-invalid-message"
        rows={4}
      />
      <FieldDescription id="textarea-invalid-description">
        Include a little more detail.
      </FieldDescription>
      <FieldError id="textarea-invalid-error">
        Please enter at least 20 characters.
      </FieldError>
    </Field>
  );
}
