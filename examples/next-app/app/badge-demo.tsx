"use client";

import { Badge } from "@glossy-ui/react";

export function BadgeDemo() {
  return (
    <section
      aria-labelledby="badge-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2 className="text-glossy-xl font-semibold" id="badge-demo-heading">
          Badge
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          Compact labels imported from the public package entry point.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-glossy-3">
        <Badge>New</Badge>
        <Badge variant="secondary">Draft</Badge>
        <Badge variant="destructive">Action needed</Badge>
        <Badge asChild variant="link">
          <a href="#badge-demo-heading">Release notes</a>
        </Badge>
      </div>
    </section>
  );
}
