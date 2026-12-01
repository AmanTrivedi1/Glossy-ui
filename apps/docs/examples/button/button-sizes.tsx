import { Button } from "@glossy-ui/react";

export function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-glossy-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}
