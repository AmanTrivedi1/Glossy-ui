"use client";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@glossy-ui/react";

export function AvatarDemo() {
  return (
    <section
      aria-labelledby="avatar-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2 className="text-glossy-xl font-semibold" id="avatar-demo-heading">
          Avatar
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          Profile fallbacks and overlapping group counts from the public package.
        </p>
      </div>
      <AvatarGroup aria-label="Workspace members" role="group">
        <Avatar size="sm">
          <AvatarFallback>AM</AvatarFallback>
          <AvatarBadge aria-hidden="true" />
        </Avatar>
        <Avatar size="sm">
          <AvatarFallback>JL</AvatarFallback>
        </Avatar>
        <Avatar size="sm">
          <AvatarFallback>RC</AvatarFallback>
        </Avatar>
        <AvatarGroupCount size="sm">+2</AvatarGroupCount>
      </AvatarGroup>
    </section>
  );
}
