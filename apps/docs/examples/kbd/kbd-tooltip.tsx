import {
  Button,
  Kbd,
  KbdGroup,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@glossy-ui/react";

export function KbdTooltip() {
  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button aria-label="Open search" type="button" variant="glass">
            Search
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <span className="flex items-center gap-glossy-2">
            Open search
            <KbdGroup aria-hidden="true">
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </span>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
