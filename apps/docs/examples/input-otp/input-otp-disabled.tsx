import { InputOTP } from "@glossy-ui/react";

export function InputOTPDisabled() {
  return (
    <InputOTP
      aria-label="Disabled verification code"
      defaultValue="804"
      disabled
      length={6}
    />
  );
}
