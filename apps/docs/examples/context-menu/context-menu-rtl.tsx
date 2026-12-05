import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@glossy-ui/react";

export function ContextMenuRtl() {
  return (
    <ContextMenu dir="rtl">
      <ContextMenuTrigger asChild>
        <Button
          className="h-auto px-glossy-5 py-glossy-4"
          dir="rtl"
          type="button"
          variant="glass"
        >
          انقر بزر الماوس الأيمن
        </Button>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>فتح</ContextMenuItem>
        <ContextMenuItem>نسخ</ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>مشاركة</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>نسخ الرابط</ContextMenuItem>
            <ContextMenuItem>دعوة أشخاص</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
      </ContextMenuContent>
    </ContextMenu>
  );
}
