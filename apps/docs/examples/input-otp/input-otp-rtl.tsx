import { InputOTP } from "@glossy-ui/react";

export function InputOTPRtl() {
  return (
    <div dir="rtl">
      <InputOTP
        aria-label="رمز التحقق"
        dir="rtl"
        length={6}
        defaultValue="٢٤٨١"
        inputMode="text"
      />
    </div>
  );
}
