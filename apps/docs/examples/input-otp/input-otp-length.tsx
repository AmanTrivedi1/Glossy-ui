import { InputOTP } from "@glossy-ui/react";

export function InputOTPLength() {
  return (
    <InputOTP
      aria-label="Four digit code"
      allowedPattern="[0-9]*"
      length={4}
    />
  );
}
