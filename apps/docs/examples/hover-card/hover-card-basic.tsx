import {
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@glossy-ui/react";

export function HoverCardBasic() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button type="button" variant="glass">Glossy UI</Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="text-glossy-sm">
          A reusable React component library with a calm, glass-inspired visual
          language.
        </p>
      </HoverCardContent>
    </HoverCard>
  );
}
