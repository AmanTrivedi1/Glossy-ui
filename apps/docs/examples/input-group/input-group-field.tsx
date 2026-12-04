import {
  Field,
  FieldDescription,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@glossy-ui/react";

export function InputGroupField() {
  return (
    <Field>
      <FieldLabel htmlFor="account-handle">Account handle</FieldLabel>
      <div className="grid gap-glossy-2">
        <InputGroup aria-label="Account handle">
          <InputGroupAddon position="inline-start">
            <InputGroupText>@</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            className="ml-2"
            autoComplete="username"
            id="account-handle"
            name="handle"
            placeholder="yourname"
          />
        </InputGroup>
        <FieldDescription>
          Use the name people will recognize.
        </FieldDescription>
      </div>
    </Field>
  );
}
