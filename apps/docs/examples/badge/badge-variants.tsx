"use client";

import { Badge } from "@glossy-ui/react";
import type { BadgeVariant } from "@glossy-ui/react";

const variants: BadgeVariant[] = [
  "default",
  "secondary",
  "destructive",
  "outline",
  "ghost",
  "link",
];

export function BadgeVariants() {
  return (
    <div className="flex flex-wrap items-center gap-glossy-3">
      {variants.map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  );
}
