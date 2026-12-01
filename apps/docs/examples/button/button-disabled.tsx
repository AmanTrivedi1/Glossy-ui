import { Button } from "@glossy-ui/react";

export function ButtonDisabled() {
  return (
    <div className="flex flex-wrap items-center gap-glossy-3">
      <Button disabled>Unavailable</Button>
      <Button disabled variant="glass">
        Unavailable
      </Button>
    </div>
  );
}
