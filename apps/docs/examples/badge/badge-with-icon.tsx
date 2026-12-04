"use client";

import { Bookmark, Check } from "lucide-react";
import { Badge } from "@glossy-ui/react";

export function BadgeWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-glossy-3">
      <Badge>
        <Check aria-hidden="true" />
        Verified
      </Badge>
      <Badge variant="secondary">
        <Bookmark aria-hidden="true" />
        Saved for later
      </Badge>
    </div>
  );
}
