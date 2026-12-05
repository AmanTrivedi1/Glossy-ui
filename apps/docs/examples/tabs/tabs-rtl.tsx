import { Tabs, TabsContent, TabsList, TabsTrigger } from "@glossy-ui/react";

export function TabsRtl() {
  return (
    <Tabs className="w-full max-w-md" defaultValue="overview" dir="rtl">
      <TabsList aria-label="أقسام المشروع">
        <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
        <TabsTrigger value="activity">النشاط</TabsTrigger>
        <TabsTrigger value="settings">الإعدادات</TabsTrigger>
      </TabsList>
      <TabsContent
        className="rounded-glossy-lg border border-glossy-border bg-glossy-surface p-glossy-4"
        value="overview"
      >
        عرض مقاييس المشروع والأنشطة الأخيرة.
      </TabsContent>
      <TabsContent className="py-glossy-3" value="activity">
        آخر تحديثات فريقك.
      </TabsContent>
      <TabsContent className="py-glossy-3" value="settings">
        إعدادات المشروع.
      </TabsContent>
    </Tabs>
  );
}
