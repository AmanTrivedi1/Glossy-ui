import { Skeleton } from "@glossy-ui/react";

export function SkeletonRtl() {
  return (
    <div
      aria-busy="true"
      aria-label="جار تحميل الملف الشخصي"
      className="flex w-full max-w-sm items-center gap-glossy-4"
      dir="rtl"
      role="status"
    >
      <Skeleton className="size-12 shrink-0 rounded-glossy-full" />
      <div className="grid flex-1 gap-glossy-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-48 max-w-full" />
      </div>
    </div>
  );
}
