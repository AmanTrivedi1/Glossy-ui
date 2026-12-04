import {
  Button,
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
} from "@glossy-ui/react";

export function PopoverCustomAnchor() {
  return (
    <Popover>
      <div className="grid justify-items-center gap-glossy-3">
        <PopoverAnchor>
          <span className="rounded-glossy-md border border-glossy-border px-glossy-3 py-glossy-2 text-glossy-sm">
            Independent anchor
          </span>
        </PopoverAnchor>
        <PopoverTrigger asChild>
          <Button type="button" variant="glass">Toggle content</Button>
        </PopoverTrigger>
      </div>
      <PopoverContent aria-label="Anchored content" side="right">
        Positioned from the separate anchor element.
      </PopoverContent>
    </Popover>
  );
}
