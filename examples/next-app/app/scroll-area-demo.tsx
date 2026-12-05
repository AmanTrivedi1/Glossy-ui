"use client";

import {
  ScrollArea,
  ScrollAreaViewport,
  ScrollBar,
  Separator,
} from "@glossy-ui/react";

const recentActivity = [
  "Updated profile settings",
  "Created a new workspace",
  "Invited two teammates",
  "Published the spring collection",
  "Changed notification preferences",
  "Added a new payment method",
  "Reviewed the latest release notes",
];

export function ScrollAreaDemo() {
  return (
    <section className="grid gap-glossy-3">
      <h2 className="text-glossy-xl font-semibold">Scroll Area</h2>
      <ScrollArea className="h-56 w-full max-w-sm rounded-glossy-lg border border-glossy-border bg-glossy-surface">
        <ScrollAreaViewport
          aria-label="Recent activity"
          className="p-glossy-3"
        >
          <ul className="grid">
            {recentActivity.map((activity, index) => (
              <li className="py-glossy-3 text-glossy-sm" key={activity}>
                {activity}
                {index < recentActivity.length - 1 ? <Separator /> : null}
              </li>
            ))}
          </ul>
        </ScrollAreaViewport>
        <ScrollBar />
      </ScrollArea>
    </section>
  );
}
