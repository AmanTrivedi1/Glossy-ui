import { Field, FieldGroup, FieldLabel, Input } from "@glossy-ui/react";

export function InputFile() {
  return (
    <FieldGroup
      className="max-w-sm"
      style={{ gap: "var(--glossy-space-4)" }}
    >
      <Field>
        <FieldLabel htmlFor="file-image">One image</FieldLabel>
        <Input accept="image/*" id="file-image" name="image" type="file" />
      </Field>
      <Field>
        <FieldLabel htmlFor="file-documents">Multiple documents</FieldLabel>
        <Input
          accept=".pdf,.doc,.docx"
          id="file-documents"
          multiple
          name="documents"
          type="file"
        />
      </Field>
    </FieldGroup>
  );
}
