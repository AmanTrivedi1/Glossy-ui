"use client";

import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@glossy-ui/react";

export function AccordionRtl() {
  return (
    <div className="max-w-xl" dir="rtl">
      <Accordion type="single" collapsible>
        <AccordionItem value="delivery">
          <AccordionHeader>
            <AccordionTrigger>متى سيصل طلبي؟</AccordionTrigger>
          </AccordionHeader>
          <AccordionContent>
            تتم معالجة الطلبات خلال يوم عمل واحد، ويصل الشحن عادةً خلال ثلاثة
            إلى خمسة أيام عمل.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns">
          <AccordionHeader>
            <AccordionTrigger>ما هي سياسة الإرجاع؟</AccordionTrigger>
          </AccordionHeader>
          <AccordionContent>
            يمكنك إرجاع المنتجات غير المستخدمة خلال 30 يومًا من تاريخ الاستلام.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
