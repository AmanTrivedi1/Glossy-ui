import {
  Checkbox,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@glossy-ui/react";

export function CheckboxStates() {
  return (
    <div className="grid max-w-sm gap-glossy-5">
      <div className="flex items-start gap-glossy-3">
        <Checkbox
          aria-describedby="terms-error"
          aria-invalid="true"
          id="required-terms"
        />
        <div className="grid gap-glossy-1">
          <FieldLabel htmlFor="required-terms">
            Accept the workspace terms
          </FieldLabel>
          <FieldDescription>
            Required before you can invite teammates.
          </FieldDescription>
          <FieldError id="terms-error">
            Please accept the terms to continue.
          </FieldError>
        </div>
      </div>
      <div className="flex items-center gap-glossy-3">
        <Checkbox defaultChecked disabled id="managed-setting" />
        <FieldLabel htmlFor="managed-setting">
          Managed by your organization
        </FieldLabel>
      </div>
    </div>
  );
}
