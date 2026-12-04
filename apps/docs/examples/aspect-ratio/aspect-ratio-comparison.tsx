"use client";

import { AspectRatio } from "@glossy-ui/react";

export function AspectRatioComparison() {
  return (
    <div className="grid gap-glossy-5 sm:grid-cols-2">
      <figure className="grid content-start gap-glossy-2">
        <AspectRatio
          className="rounded-glossy-lg border border-glossy-border bg-glossy-surface"
          ratio={4 / 3}
        >
          <div className="grid h-full w-full place-items-center bg-glossy-primary/10 text-glossy-sm font-medium">
            4:3 · Editorial
          </div>
        </AspectRatio>
        <figcaption className="text-glossy-xs text-glossy-foreground/70">
          A compact landscape frame
        </figcaption>
      </figure>
      <figure className="grid content-start gap-glossy-2">
        <AspectRatio
          className="rounded-glossy-lg border border-glossy-border bg-glossy-surface"
          ratio={21 / 9}
        >
          <div className="grid h-full w-full place-items-center bg-glossy-primary/10 text-glossy-sm font-medium">
            21:9 · Panorama
          </div>
        </AspectRatio>
        <figcaption className="text-glossy-xs text-glossy-foreground/70">
          A wider cinematic frame
        </figcaption>
      </figure>
    </div>
  );
}
