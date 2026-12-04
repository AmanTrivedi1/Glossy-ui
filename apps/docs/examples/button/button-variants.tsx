import { Button } from "@glossy-ui/react";

export function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center gap-glossy-3">
      <Button>Default</Button>
      <Button variant="glass">Glass</Button>
    </div>
  );
}
