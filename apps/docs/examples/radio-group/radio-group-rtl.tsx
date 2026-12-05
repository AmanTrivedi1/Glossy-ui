import {
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from "@glossy-ui/react";

const contactMethods = [
  { value: "email", label: "البريد الإلكتروني" },
  { value: "phone", label: "الهاتف" },
  { value: "none", label: "بدون إشعارات" },
];

export function RadioGroupRtl() {
  return (
    <div className="w-full max-w-sm" dir="rtl" lang="ar">
      <FieldSet>
        <FieldLegend id="rtl-contact-label">طريقة التواصل</FieldLegend>
        <FieldDescription id="rtl-contact-description">
          اختر الطريقة المفضلة للتواصل معك.
        </FieldDescription>
        <RadioGroup
          aria-describedby="rtl-contact-description"
          aria-labelledby="rtl-contact-label"
          defaultValue="email"
          dir="rtl"
        >
          {contactMethods.map((method) => {
            const id = `rtl-contact-${method.value}`;
            return (
              <div className="flex items-center gap-glossy-3" key={method.value}>
                <RadioGroupItem id={id} value={method.value} />
                <FieldLabel htmlFor={id}>{method.label}</FieldLabel>
              </div>
            );
          })}
        </RadioGroup>
      </FieldSet>
    </div>
  );
}
