import { Input, Label } from "@glossy-ui/react";

export function LabelDemo() {
  return (
    <section
      aria-labelledby="label-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2 className="text-glossy-xl font-semibold" id="label-demo-heading">
          Label consumer
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A native control label imported from the public package entry point.
        </p>
      </div>
      <div className="grid max-w-sm gap-glossy-2">
        <Label htmlFor="consumer-display-name">Display name</Label>
        <Input
          autoComplete="name"
          id="consumer-display-name"
          name="displayName"
          placeholder="Your name"
        />
      </div>
    </section>
  );
}
