import { Kbd, KbdGroup } from "@glossy-ui/react";

export function KbdRtl() {
  return (
    <div dir="rtl" className="grid justify-items-start gap-glossy-2">
      <p className="text-glossy-sm">اختصار التنسيق الغامق</p>
      <KbdGroup aria-label="اختصار التنسيق الغامق" role="group">
        <Kbd>Ctrl</Kbd>
        <span aria-hidden="true" className="text-glossy-foreground/60">
          +
        </span>
        <Kbd>B</Kbd>
      </KbdGroup>
    </div>
  );
}
