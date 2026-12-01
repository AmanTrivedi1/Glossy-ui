import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  Input,
} from "@glossy-ui/react";

export function FieldResponsive() {
  return (
    <FieldGroup className="max-w-xl">
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="field-responsive-name">Full name</FieldLabel>
          <FieldDescription id="field-responsive-name-description">
            Enter your name as it appears on your account.
          </FieldDescription>
        </FieldContent>
        <Input
          aria-describedby="field-responsive-name-description"
          id="field-responsive-name"
          name="name"
        />
      </Field>
    </FieldGroup>
  );
}
