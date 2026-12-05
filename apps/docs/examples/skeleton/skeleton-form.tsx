import { Skeleton } from "@glossy-ui/react";

export function SkeletonForm() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading account form"
      className="grid w-full max-w-sm gap-glossy-4"
      role="status"
    >
      <div className="grid gap-glossy-2">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-10 w-full rounded-glossy-control" />
      </div>
      <div className="grid gap-glossy-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-10 w-full rounded-glossy-control" />
      </div>
      <Skeleton className="h-10 w-28 rounded-glossy-full" />
    </div>
  );
}
