import { Button, Popover, PopoverContent, PopoverTrigger } from "@glossy-ui/react";

export function PopoverRight() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button type="button" variant="glass">Right side</Button></PopoverTrigger>
      <PopoverContent aria-label="Right placement" side="right">Placed to the right when space allows.</PopoverContent>
    </Popover>
  );
}
