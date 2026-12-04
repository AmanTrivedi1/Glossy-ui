import { Button, Popover, PopoverContent, PopoverTrigger } from "@glossy-ui/react";

export function PopoverRtl() {
  return (
    <div dir="rtl">
      <Popover dir="rtl">
        <PopoverTrigger asChild><Button type="button" variant="glass">افتح التفاصيل</Button></PopoverTrigger>
        <PopoverContent aria-label="معلومات إضافية" align="start">
          يتم وضع المحتوى مع مراعاة اتجاه الكتابة من اليمين إلى اليسار.
        </PopoverContent>
      </Popover>
    </div>
  );
}
