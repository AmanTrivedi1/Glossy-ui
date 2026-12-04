import { InputOTP } from "@glossy-ui/react";

export function InputOTPNumeric() {
  return (
    <InputOTP
      aria-label="Numeric verification code"
      allowedPattern="[0-9]*"
      inputMode="numeric"
      length={6}
    />
  );
}
