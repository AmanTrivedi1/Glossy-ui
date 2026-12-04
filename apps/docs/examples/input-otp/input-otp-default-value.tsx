import { InputOTP } from "@glossy-ui/react";

export function InputOTPDefaultValue() {
  return (
    <InputOTP
      aria-label="Code with an initial value"
      defaultValue="4281"
      length={6}
    />
  );
}
