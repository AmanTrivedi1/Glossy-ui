"use client";

import { AspectRatio } from "@glossy-ui/react";

export function AspectRatioDemo() {
  return (
    <section
      aria-labelledby="aspect-ratio-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2
          className="text-glossy-xl font-semibold"
          id="aspect-ratio-demo-heading"
        >
          Aspect Ratio
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A responsive 16:9 frame imported from the public package entry point.
        </p>
      </div>
      <AspectRatio
        className="rounded-glossy-lg border border-glossy-border bg-glossy-surface"
        ratio={16 / 9}
      >
        <div className="grid h-full w-full place-items-center bg-glossy-primary/10 text-glossy-sm font-medium">
          Workspace preview · 16:9
        </div>
      </AspectRatio>
    </section>
  );
}
