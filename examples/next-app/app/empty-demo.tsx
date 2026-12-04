"use client";

import {
  Button,
  Empty,
  EmptyActions,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@glossy-ui/react";

export function EmptyDemo() {
  return (
    <section className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6">
      <h2 className="text-glossy-xl font-semibold">Empty State</h2>
      <Empty aria-labelledby="consumer-empty-title">
        <EmptyHeader>
          <EmptyTitle id="consumer-empty-title">No saved views</EmptyTitle>
          <EmptyDescription>
            Create a view to keep your frequently used filters close.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyActions>
          <Button type="button">Create a view</Button>
        </EmptyActions>
      </Empty>
    </section>
  );
}
