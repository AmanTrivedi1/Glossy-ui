import { Spinner } from "@glossy-ui/react";

export function SpinnerRtl() {
  return (
    <div
      className="flex items-center gap-glossy-3 text-glossy-foreground"
      dir="rtl"
    >
      <Spinner aria-hidden="true" />
      <span>جاري معالجة الدفع</span>
    </div>
  );
}
