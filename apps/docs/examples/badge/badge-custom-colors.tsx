"use client";

import { Badge } from "@glossy-ui/react";

export function BadgeCustomColors() {
  return (
    <div className="flex flex-wrap items-center gap-glossy-3">
      <Badge className="border-glossy-primary/35 bg-glossy-primary/10 text-glossy-primary">
        Design
      </Badge>
      <Badge className="border-glossy-danger/35 bg-glossy-danger/10 text-glossy-danger">
        Needs review
      </Badge>
      <Badge variant="outline" className="border-glossy-focus/40 text-glossy-focus">
        In progress
      </Badge>
    </div>
  );
}
