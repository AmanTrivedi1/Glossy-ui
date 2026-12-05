import {
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from "@glossy-ui/react";

const contactMethods = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
];

export function RadioGroupInvalid() {
  return (
    <FieldSet className="max-w-sm" data-invalid="true">
      <FieldLegend id="contact-method-label">Preferred contact method</FieldLegend>
      <RadioGroup
        aria-describedby="contact-method-error"
        aria-labelledby="contact-method-label"
        aria-invalid="true"
        required
      >
        {contactMethods.map((method) => {
          const id = `contact-method-${method.value}`;
          return (
            <div className="flex items-center gap-glossy-3" key={method.value}>
              <RadioGroupItem
                aria-describedby="contact-method-error"
                aria-invalid="true"
                id={id}
                value={method.value}
              />
              <FieldLabel htmlFor={id}>{method.label}</FieldLabel>
            </div>
          );
        })}
      </RadioGroup>
      <FieldError id="contact-method-error">
        Choose a contact method to continue.
      </FieldError>
    </FieldSet>
  );
}
