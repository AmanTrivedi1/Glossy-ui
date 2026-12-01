import { Button } from "@glossy-ui/react";

export function ButtonVariants() {
  return (
    <div className="grid w-full gap-glossy-4 sm:grid-cols-2">
      <section className="light rounded-glossy-lg border border-glossy-border bg-glossy-background p-glossy-4 text-glossy-foreground">
        <h3 className="mb-glossy-3 text-glossy-sm font-medium">Light theme</h3>
        <div className="flex flex-wrap gap-glossy-3">
          <Button>Default</Button>
          <Button variant="glass">Glass</Button>
        </div>
      </section>
      <section className="dark rounded-glossy-lg border border-glossy-border bg-glossy-background p-glossy-4 text-glossy-foreground">
        <h3 className="mb-glossy-3 text-glossy-sm font-medium">Dark theme</h3>
        <div className="flex flex-wrap gap-glossy-3">
          <Button>Default</Button>
          <Button variant="glass">Glass</Button>
        </div>
      </section>
    </div>
  );
}
