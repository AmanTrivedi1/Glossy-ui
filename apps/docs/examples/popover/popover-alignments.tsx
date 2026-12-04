import { Button, Popover, PopoverContent, PopoverTrigger } from "@glossy-ui/react";

export function PopoverAlignments() {
  return (
    <div className="flex flex-wrap gap-glossy-3">
      {(["start", "center", "end"] as const).map((align) => (
        <Popover key={align}>
          <PopoverTrigger asChild>
            <Button type="button" variant="glass">{align}</Button>
          </PopoverTrigger>
          <PopoverContent align={align} aria-label={`${align} alignment`}>
            Aligned to the {align}.
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
