import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@glossy-ui/react";

export function SelectRtl() {
  return (
    <Select defaultValue="apple" dir="rtl">
      <SelectTrigger aria-label="اختر فاكهة" className="max-w-xs">
        <SelectValue placeholder="اختر فاكهة" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">تفاح</SelectItem>
        <SelectItem value="banana">موز</SelectItem>
        <SelectItem value="orange">برتقال</SelectItem>
        <SelectItem value="pear">كمثرى</SelectItem>
      </SelectContent>
    </Select>
  );
}
