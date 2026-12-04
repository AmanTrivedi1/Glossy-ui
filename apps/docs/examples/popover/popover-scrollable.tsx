import { Button, Popover, PopoverContent, PopoverTrigger } from "@glossy-ui/react";

export function PopoverScrollable() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button type="button" variant="glass">Open details</Button></PopoverTrigger>
      <PopoverContent aria-label="Scrollable details" className="max-h-64 w-72 overflow-y-auto">
        <div className="grid gap-glossy-3">
          {Array.from({ length: 8 }, (_, index) => (
            <p className="text-glossy-sm" key={index}>
              Detail {index + 1}: popover content can scroll when it exceeds the available space.
            </p>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
