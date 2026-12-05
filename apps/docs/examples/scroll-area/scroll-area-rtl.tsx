import {
  ScrollArea,
  ScrollAreaViewport,
  ScrollBar,
  Separator,
} from "@glossy-ui/react";

const arabicTags = [
  "الإصدار ١٫٢٫٠",
  "الإصدار ١٫١٫٩",
  "الإصدار ١٫١٫٨",
  "الإصدار ١٫١٫٧",
  "الإصدار ١٫١٫٦",
  "الإصدار ١٫١٫٥",
  "الإصدار ١٫١٫٤",
];

export function ScrollAreaRtl() {
  return (
    <ScrollArea
      className="h-64 w-64 rounded-glossy-lg border border-glossy-border bg-glossy-surface"
      dir="rtl"
    >
      <ScrollAreaViewport
        aria-label="الإصدارات الأخيرة"
        className="p-glossy-3"
      >
        <h4 className="mb-glossy-2 text-glossy-sm font-semibold">العلامات</h4>
        <div className="grid">
          {arabicTags.map((tag, index) => (
            <div key={tag}>
              <p className="py-glossy-2 text-glossy-sm">{tag}</p>
              {index < arabicTags.length - 1 ? <Separator /> : null}
            </div>
          ))}
        </div>
      </ScrollAreaViewport>
      <ScrollBar />
    </ScrollArea>
  );
}
