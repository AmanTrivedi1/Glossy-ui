import {
  ScrollArea,
  ScrollAreaViewport,
  ScrollBar,
} from "@glossy-ui/react";

const collections = [
  { name: "Coastal light", detail: "Soft blues and open horizons" },
  { name: "Quiet forms", detail: "Sculptural shapes for calm spaces" },
  { name: "Daily objects", detail: "Thoughtful details, made useful" },
  { name: "Warm neutrals", detail: "A gentler take on everyday color" },
  { name: "Studio notes", detail: "Ideas from the design process" },
];

export function ScrollAreaHorizontal() {
  return (
    <ScrollArea className="h-48 w-full rounded-glossy-lg border border-glossy-border bg-glossy-surface">
      <ScrollAreaViewport
        aria-label="Featured collections"
        className="p-glossy-3"
      >
        <div className="flex w-max gap-glossy-3">
          {collections.map((collection) => (
            <article
              className="flex w-52 flex-col justify-end gap-glossy-2 rounded-glossy-md border border-glossy-border bg-glossy-background p-glossy-3"
              key={collection.name}
            >
              <h3 className="text-glossy-sm font-semibold">
                {collection.name}
              </h3>
              <p className="text-glossy-xs text-glossy-foreground/70">
                {collection.detail}
              </p>
            </article>
          ))}
        </div>
      </ScrollAreaViewport>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
