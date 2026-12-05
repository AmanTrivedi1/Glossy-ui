import {
  Card,
  CardContent,
  CardHeader,
  Skeleton,
} from "@glossy-ui/react";

export function SkeletonCard() {
  return (
    <div aria-busy="true" aria-label="Loading article card" role="status">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <Skeleton className="h-40 w-full rounded-glossy-lg" />
          <Skeleton className="h-5 w-3/4" />
        </CardHeader>
        <CardContent className="grid gap-glossy-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
        </CardContent>
      </Card>
    </div>
  );
}
