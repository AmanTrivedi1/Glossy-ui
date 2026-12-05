import { Field, FieldLabel, Textarea } from "@glossy-ui/react";

export function TextareaDisabled() {
  return (
    <Field className="max-w-md" data-disabled>
      <FieldLabel htmlFor="textarea-disabled-message">Message</FieldLabel>
      <Textarea
        disabled
        id="textarea-disabled-message"
        placeholder="Messages are unavailable right now."
        rows={4}
      />
    </Field>
  );
}
