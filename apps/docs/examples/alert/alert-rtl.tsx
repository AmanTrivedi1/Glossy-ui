"use client";

import { CircleCheck } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@glossy-ui/react";

export function AlertRtl() {
  return (
    <Alert
      aria-labelledby="alert-rtl-title"
      className="max-w-xl"
      dir="rtl"
      role="status"
      aria-live="polite"
    >
      <AlertTitle id="alert-rtl-title">
        <CircleCheck aria-hidden="true" className="text-glossy-primary" />
        تم حفظ التغييرات
      </AlertTitle>
      <AlertDescription>
        تم تحديث إعدادات مساحة العمل بنجاح.
      </AlertDescription>
    </Alert>
  );
}
