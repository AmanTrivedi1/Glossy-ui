import {
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@glossy-ui/react";

export function HoverCardProfile() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button type="button" variant="glass">Avery Chen</Button>
      </HoverCardTrigger>
      <HoverCardContent className="grid gap-glossy-3" side="bottom" align="start">
        <div className="flex items-center gap-glossy-3">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-glossy-full bg-glossy-primary/10 text-glossy-sm font-semibold text-glossy-primary"
          >
            AC
          </span>
          <div className="grid">
            <p className="text-glossy-sm font-semibold">Avery Chen</p>
            <p className="text-glossy-xs text-glossy-foreground/65">
              Product designer
            </p>
          </div>
        </div>
        <p className="text-glossy-sm text-glossy-foreground/75">
          Designing thoughtful interfaces for teams building useful tools.
        </p>
      </HoverCardContent>
    </HoverCard>
  );
}
