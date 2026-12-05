import { Skeleton } from "@glossy-ui/react";

export function SkeletonBasic() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading article"
      className="grid w-full max-w-sm gap-glossy-3"
      role="status"
    >
      <Skeleton className="h-5 w-36" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
  );
}
