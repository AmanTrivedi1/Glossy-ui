import { Button, Popover, PopoverContent, PopoverTrigger } from "@glossy-ui/react";

export function PopoverUncontrolled() {
  return (
    <Popover defaultOpen>
      <PopoverTrigger asChild><Button type="button" variant="glass">Uncontrolled popover</Button></PopoverTrigger>
      <PopoverContent aria-label="Uncontrolled content">
        This popover manages its own open state.
      </PopoverContent>
    </Popover>
  );
}
