import { Skeleton } from "@glossy-ui/react";

export function SkeletonText() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading message"
      className="grid w-full max-w-md gap-glossy-2"
      role="status"
    >
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-[92%]" />
      <Skeleton className="h-4 w-4/5" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}
