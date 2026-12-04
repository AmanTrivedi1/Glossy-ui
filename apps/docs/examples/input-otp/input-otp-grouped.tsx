import { InputOTP } from "@glossy-ui/react";

export function InputOTPGrouped() {
  return (
    <InputOTP
      aria-label="Grouped verification code"
      groupSize={3}
      length={6}
      separator="-"
    />
  );
}
