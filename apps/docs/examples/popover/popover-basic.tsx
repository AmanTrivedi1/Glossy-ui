import { Button, Popover, PopoverContent, PopoverTrigger } from "@glossy-ui/react";

export function PopoverBasic() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button type="button" variant="glass">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent aria-label="Quick information">
        <p className="text-glossy-sm">
          A small contextual surface for related content and actions.
        </p>
      </PopoverContent>
    </Popover>
  );
}
