import {
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@glossy-ui/react";

export function HoverCardProduct() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button type="button" variant="glass">Studio Headphones</Button>
      </HoverCardTrigger>
      <HoverCardContent className="grid gap-glossy-3">
        <span className="w-fit rounded-glossy-full bg-glossy-primary/10 px-glossy-2 py-glossy-1 text-glossy-xs font-medium text-glossy-primary">
          Audio
        </span>
        <div className="grid gap-glossy-1">
          <h3 className="text-glossy-base font-semibold">Studio Headphones</h3>
          <p className="text-glossy-sm text-glossy-foreground/70">
            Comfortable over-ear listening with a balanced, detailed sound.
          </p>
        </div>
        <p className="text-glossy-sm font-semibold">$149</p>
      </HoverCardContent>
    </HoverCard>
  );
}
