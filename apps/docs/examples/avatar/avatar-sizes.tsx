"use client";

import {
  Avatar,
  AvatarFallback,
} from "@glossy-ui/react";

const sizes = ["sm", "default", "lg"] as const;

export function AvatarSizes() {
  return (
    <div className="flex flex-wrap items-end gap-glossy-5">
      {sizes.map((size) => (
        <div className="grid justify-items-center gap-glossy-2" key={size}>
          <Avatar size={size}>
            <AvatarFallback>AC</AvatarFallback>
          </Avatar>
          <span className="text-glossy-xs text-glossy-foreground/70">
            {size}
          </span>
        </div>
      ))}
    </div>
  );
}
