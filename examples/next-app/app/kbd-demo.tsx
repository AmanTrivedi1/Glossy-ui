import { Kbd, KbdGroup } from "@glossy-ui/react";

export function KbdDemo() {
  return (
    <section
      aria-labelledby="kbd-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2 className="text-glossy-xl font-semibold" id="kbd-demo-heading">
          Keyboard shortcut
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          Semantic keycaps imported from the public package entry point.
        </p>
      </div>
      <div className="flex items-center gap-glossy-3 text-glossy-sm">
        Open the command palette
        <KbdGroup aria-label="Command palette shortcut" role="group">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </div>
    </section>
  );
}
