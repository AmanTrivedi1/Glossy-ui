import { Marker, MarkerContent, MarkerIcon } from "@glossy-ui/react";

export function MarkerDemo() {
  return (
    <section
      aria-labelledby="marker-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2 className="text-glossy-xl font-semibold" id="marker-demo-heading">
          Marker consumer
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A reusable status note from the public package entry point.
        </p>
      </div>
      <Marker role="status">
        <MarkerIcon>
          <span className="font-semibold">✓</span>
        </MarkerIcon>
        <MarkerContent>Workspace changes saved</MarkerContent>
      </Marker>
    </section>
  );
}
