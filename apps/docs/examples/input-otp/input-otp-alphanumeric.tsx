import { InputOTP } from "@glossy-ui/react";

export function InputOTPAlphanumeric() {
  return (
    <InputOTP
      aria-label="Alphanumeric access code"
      allowedPattern="[a-zA-Z0-9]*"
      autoCapitalize="characters"
      inputMode="text"
      length={6}
    />
  );
}
