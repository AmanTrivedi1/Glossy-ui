import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  Input,
} from "@glossy-ui/react";

export function FieldRtl() {
  return (
    <div className="w-full max-w-sm" dir="rtl">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="field-rtl-name">الاسم الكامل</FieldLabel>
          <Input
            autoComplete="name"
            id="field-rtl-name"
            name="name"
            placeholder="الاسم الكامل"
          />
          <FieldDescription id="field-rtl-name-description">
            أدخل الاسم المرتبط بحسابك.
          </FieldDescription>
        </Field>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="field-rtl-updates">
            تلقي تحديثات البريد الإلكتروني
          </FieldLabel>
        </Field>
      </FieldGroup>
    </div>
  );
}
