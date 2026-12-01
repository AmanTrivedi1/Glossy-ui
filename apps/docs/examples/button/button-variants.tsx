import { Button } from "@glossy-ui/react";

export function ButtonVariants() {
  return (
    <div className="flex w-full flex-wrap gap-glossy-3">
      <Button>Default</Button>
      <Button variant="glass">Glass</Button>
    </div>
  );
}
