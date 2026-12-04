import { InputOTP } from "@glossy-ui/react";

export function InputOTPMasked() {
  return (
    <InputOTP
      aria-label="Private verification code"
      defaultValue="83"
      length={6}
      mask
    />
  );
}
