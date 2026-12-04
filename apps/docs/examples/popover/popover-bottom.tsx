import { Button, Popover, PopoverContent, PopoverTrigger } from "@glossy-ui/react";

export function PopoverBottom() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button type="button" variant="glass">Below</Button></PopoverTrigger>
      <PopoverContent aria-label="Bottom placement" side="bottom">Placed below its trigger.</PopoverContent>
    </Popover>
  );
}
