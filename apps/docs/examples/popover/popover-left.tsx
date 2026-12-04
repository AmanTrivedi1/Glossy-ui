import { Button, Popover, PopoverContent, PopoverTrigger } from "@glossy-ui/react";

export function PopoverLeft() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button type="button" variant="glass">Left side</Button></PopoverTrigger>
      <PopoverContent aria-label="Left placement" side="left">Placed to the left when space allows.</PopoverContent>
    </Popover>
  );
}
