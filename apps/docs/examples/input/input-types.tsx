import { Field, FieldGroup, FieldLabel, Input } from "@glossy-ui/react";

const examples = [
  { label: "Text", type: "text" },
  { label: "Email", type: "email" },
  { label: "Password", type: "password" },
  { label: "Number", type: "number" },
  { label: "Search", type: "search" },
  { label: "Telephone", type: "tel" },
  { label: "URL", type: "url" },
] as const;

export function InputTypes() {
  return (
    <FieldGroup
      className="max-w-sm"
      style={{ gap: "var(--glossy-space-4)" }}
    >
      {examples.map(({ label, type }) => (
        <Field key={type}>
          <FieldLabel htmlFor={`input-type-${type}`}>{label}</FieldLabel>
          <Input
            id={`input-type-${type}`}
            placeholder={`${label} input`}
            type={type}
          />
        </Field>
      ))}
    </FieldGroup>
  );
}
