import { Button, Popover, PopoverContent, PopoverTrigger } from "@glossy-ui/react";

export function PopoverWidth() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button type="button" variant="glass">Wide content</Button></PopoverTrigger>
      <PopoverContent aria-label="Wide content" className="w-80">
        Use className to set a width that suits your content while the viewport collision behavior keeps it visible.
      </PopoverContent>
    </Popover>
  );
}
