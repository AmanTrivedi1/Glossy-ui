"use client";

import { AspectRatio } from "@glossy-ui/react";

export function AspectRatioPortrait() {
  return (
    <AspectRatio
      className="mx-auto max-w-56 rounded-glossy-xl border border-glossy-border bg-glossy-surface"
      ratio={9 / 16}
    >
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-b from-glossy-primary/20 via-glossy-surface to-glossy-primary/10 p-glossy-4">
        <span className="text-glossy-xs font-semibold uppercase tracking-[0.16em] text-glossy-foreground/65">
          Reading list
        </span>
        <div>
          <p className="text-glossy-xl font-semibold leading-tight tracking-tight">
            Forms of
            <br />
            quiet
          </p>
          <p className="mt-glossy-2 text-glossy-xs text-glossy-foreground/70">
            An editorial cover, composed to a portrait frame.
          </p>
        </div>
      </div>
    </AspectRatio>
  );
}
