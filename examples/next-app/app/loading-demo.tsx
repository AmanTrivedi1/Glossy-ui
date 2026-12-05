import { Skeleton, Spinner } from "@glossy-ui/react";

export function LoadingDemo() {
  return (
    <section className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-5">
      <div>
        <h2 className="text-glossy-lg font-semibold">Loading states</h2>
        <p className="mt-glossy-1 text-glossy-sm text-glossy-foreground/70">
          Skeleton placeholders and a labeled spinner from the public package.
        </p>
      </div>
      <div className="flex items-center gap-glossy-4">
        <div
          aria-busy="true"
          aria-label="Loading account"
          className="grid flex-1 gap-glossy-2"
          role="status"
        >
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-48 max-w-full" />
        </div>
        <Spinner aria-label="Refreshing account" />
      </div>
    </section>
  );
}
