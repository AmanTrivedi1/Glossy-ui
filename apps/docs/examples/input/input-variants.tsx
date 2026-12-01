import { Field, FieldGroup, FieldLabel, Input } from "@glossy-ui/react";

export function InputVariants() {
  return (
    <FieldGroup
      className="max-w-sm"
      style={{ gap: "var(--glossy-space-4)" }}
    >
      <Field>
        <FieldLabel htmlFor="default-variant-input">Default</FieldLabel>
        <Input
          aria-label="Default variant"
          id="default-variant-input"
          placeholder="Default surface"
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="glass-variant-input">Glass</FieldLabel>
        <Input
          aria-label="Glass variant"
          id="glass-variant-input"
          placeholder="Shared glass material"
          variant="glass"
        />
      </Field>
    </FieldGroup>
  );
}
