import { Field, FieldLabel, InputOTP } from "@glossy-ui/react";

export function InputOTPAutocomplete() {
  return (
    <Field>
      <FieldLabel htmlFor="sms-code">SMS verification code</FieldLabel>
      <InputOTP
        autoComplete="one-time-code"
        id="sms-code"
        inputMode="numeric"
        length={6}
        name="smsCode"
      />
    </Field>
  );
}
