"use client";

import {
  Avatar,
  AvatarFallback,
} from "@glossy-ui/react";

export function AvatarFallbackExample() {
  return (
    <div className="flex items-center gap-glossy-3">
      <Avatar>
        <AvatarFallback>MR</AvatarFallback>
      </Avatar>
      <div>
        <p className="text-glossy-sm font-semibold">Morgan Rivera</p>
        <p className="text-glossy-xs text-glossy-foreground/70">
          Initials remain available when no image is supplied.
        </p>
      </div>
    </div>
  );
}
