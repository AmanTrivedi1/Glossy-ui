"use client";

import { Check } from "lucide-react";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@glossy-ui/react";

export function AvatarBadgeExample() {
  return (
    <div className="flex items-center gap-glossy-3">
      <Avatar>
        <AvatarImage
          alt=""
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=160&fit=crop&crop=faces"
        />
        <AvatarFallback>JL</AvatarFallback>
        <AvatarBadge aria-hidden="true">
          <Check />
        </AvatarBadge>
      </Avatar>
      <div>
        <p className="text-glossy-sm font-semibold">Jordan Lee</p>
        <p className="text-glossy-xs text-glossy-foreground/70">
          Verified contributor
        </p>
      </div>
    </div>
  );
}
