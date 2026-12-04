"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@glossy-ui/react";

export function AvatarBasic() {
  return (
    <div className="flex items-center gap-glossy-3">
      <Avatar>
        <AvatarImage
          alt=""
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=160&fit=crop&crop=faces"
        />
        <AvatarFallback>AC</AvatarFallback>
      </Avatar>
      <div>
        <p className="text-glossy-sm font-semibold">Avery Chen</p>
        <p className="text-glossy-xs text-glossy-foreground/70">
          Product designer
        </p>
      </div>
    </div>
  );
}
