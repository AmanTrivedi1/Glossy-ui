import {
  Button,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@glossy-ui/react";

export function PopoverActions() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button type="button" variant="glass">Archive item</Button></PopoverTrigger>
      <PopoverContent aria-label="Confirm archive" className="grid gap-glossy-3">
        <p className="text-glossy-sm">Move this item to the archive?</p>
        <div className="flex justify-end gap-glossy-2">
          <PopoverClose asChild><Button type="button" variant="glass" size="sm">Cancel</Button></PopoverClose>
          <PopoverClose asChild><Button type="button" size="sm">Archive</Button></PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  );
}
