"use client";

import {
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@glossy-ui/react";

export function HoverCardDemo() {
  return (
    <section className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6">
      <div>
        <h2 className="text-glossy-xl font-semibold">Hover Card</h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A delayed profile preview imported from the public package.
        </p>
      </div>
      <HoverCard openDelay={250}>
        <HoverCardTrigger asChild>
          <Button type="button" variant="glass">Jordan Lee</Button>
        </HoverCardTrigger>
        <HoverCardContent align="start">
          <div className="grid gap-glossy-2">
            <p className="text-glossy-sm font-semibold">Jordan Lee</p>
            <p className="text-glossy-sm text-glossy-foreground/70">
              Workspace administrator
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>
    </section>
  );
}
