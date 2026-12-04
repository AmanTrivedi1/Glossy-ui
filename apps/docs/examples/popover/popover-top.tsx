import { Button, Popover, PopoverContent, PopoverTrigger } from "@glossy-ui/react";

export function PopoverTop() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button type="button" variant="glass">Above</Button></PopoverTrigger>
      <PopoverContent aria-label="Top placement" side="top">Placed above its trigger.</PopoverContent>
    </Popover>
  );
}
