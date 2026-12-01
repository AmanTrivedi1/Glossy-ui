import { Field, FieldGroup, FieldLabel, Input } from "@glossy-ui/react";

const sizes = ["sm", "md", "lg"] as const;

export function InputSizes() {
  return (
    <FieldGroup
      className="max-w-sm"
      style={{ gap: "var(--glossy-space-4)" }}
    >
      {sizes.map((size) => (
        <Field key={size}>
          <FieldLabel htmlFor={`input-size-${size}`}>
            {size.toUpperCase()}
          </FieldLabel>
          <Input
            aria-label={`${size} input`}
            id={`input-size-${size}`}
            placeholder="Email address"
            size={size}
          />
        </Field>
      ))}
    </FieldGroup>
  );
}
