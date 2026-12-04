"use client";

import { AspectRatio } from "@glossy-ui/react";

export function AspectRatioSquare() {
  return (
    <AspectRatio
      className="max-w-64 rounded-glossy-xl border border-glossy-border bg-glossy-surface"
      ratio={1}
    >
      <div className="flex h-full w-full flex-col items-center justify-center gap-glossy-3 bg-gradient-to-br from-glossy-primary/20 via-glossy-surface to-glossy-primary/5 p-glossy-5 text-center">
        <span className="text-glossy-xs font-semibold uppercase tracking-[0.2em] text-glossy-foreground/60">
          Studio Sessions
        </span>
        <span className="text-glossy-2xl font-semibold tracking-tight">
          STILL
        </span>
        <span className="text-glossy-xs text-glossy-foreground/70">
          Volume 02 · 2026
        </span>
      </div>
    </AspectRatio>
  );
}
