import { Field, FieldLabel, Textarea } from "@glossy-ui/react";

export function TextareaRtl() {
  return (
    <Field className="max-w-md" dir="rtl">
      <FieldLabel htmlFor="textarea-rtl-feedback">التعليقات</FieldLabel>
      <Textarea
        id="textarea-rtl-feedback"
        name="feedback"
        placeholder="شاركنا أفكارك حول خدمتنا."
        rows={4}
      />
    </Field>
  );
}
