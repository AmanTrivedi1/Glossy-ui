import { Skeleton } from "@glossy-ui/react";

const rows = ["row-1", "row-2", "row-3"];

export function SkeletonTable() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading recent activity"
      className="grid w-full max-w-xl gap-glossy-3"
      role="status"
    >
      <div className="grid grid-cols-3 gap-glossy-4 border-b border-glossy-border pb-glossy-2">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3 w-16" />
      </div>
      {rows.map((row) => (
        <div className="grid grid-cols-3 gap-glossy-4" key={row}>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-3/5" />
        </div>
      ))}
    </div>
  );
}
