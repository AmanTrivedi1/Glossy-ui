import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@glossy-ui/react";

export function EmptyCustomContent() {
  return (
    <Empty aria-labelledby="empty-custom-title">
      <EmptyHeader>
        <EmptyTitle id="empty-custom-title">No matching results</EmptyTitle>
        <EmptyDescription>
          Adjust your filters or reset them to see more results.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="grid max-w-sm gap-glossy-3">
        <p className="rounded-glossy-md border border-glossy-border bg-glossy-surface px-glossy-3 py-glossy-2 text-glossy-xs text-glossy-foreground/70">
          Tip: try a shorter keyword or a broader date range.
        </p>
        <Button type="button" variant="glass">Reset filters</Button>
      </EmptyContent>
    </Empty>
  );
}
