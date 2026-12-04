import {
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@glossy-ui/react";

export function HoverCardPositioning() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button type="button" variant="glass">Position preview</Button>
      </HoverCardTrigger>
      <HoverCardContent
        align="start"
        alignOffset={4}
        side="right"
        sideOffset={10}
      >
        The card aligns to the start edge and shifts when the viewport is tight.
      </HoverCardContent>
    </HoverCard>
  );
}
