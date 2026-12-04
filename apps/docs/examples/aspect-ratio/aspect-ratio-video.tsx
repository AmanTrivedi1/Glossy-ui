"use client";

import { AspectRatio } from "@glossy-ui/react";

export function AspectRatioVideo() {
  return (
    <AspectRatio
      className="max-w-2xl rounded-glossy-xl border border-glossy-border bg-glossy-surface"
      ratio={16 / 9}
    >
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-glossy-primary/20 via-glossy-surface to-glossy-primary/10 p-glossy-5 sm:p-glossy-8">
        <span className="text-glossy-xs font-semibold uppercase tracking-[0.18em] text-glossy-foreground/65">
          Field Notes · 04
        </span>
        <div className="flex items-end justify-between gap-glossy-4">
          <div>
            <p className="text-glossy-2xl font-semibold tracking-tight sm:text-3xl">
              A quieter kind of weekend
            </p>
            <p className="mt-glossy-2 text-glossy-sm text-glossy-foreground/70">
              Coastline journal · 08:42
            </p>
          </div>
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-glossy-full border border-glossy-glass-border bg-glossy-surface/70 text-glossy-sm font-semibold shadow-glossy-sm"
          >
            Play
          </span>
        </div>
      </div>
    </AspectRatio>
  );
}
