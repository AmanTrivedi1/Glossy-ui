import { Field, FieldLabel, Switch } from "@glossy-ui/react";

export function SwitchRtl() {
  return (
    <div className="w-full max-w-sm" dir="rtl">
      <Field orientation="horizontal">
        <FieldLabel htmlFor="switch-rtl">إشعارات البريد الإلكتروني</FieldLabel>
        <Switch defaultChecked id="switch-rtl" />
      </Field>
    </div>
  );
}
