import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@glossy-ui/react";

const sides = ["top", "right", "bottom", "left"] as const;

export function TooltipPlacements() {
  return (
    <TooltipProvider delayDuration={150}>
      <div className="flex flex-wrap items-center justify-center gap-glossy-3">
        {sides.map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button type="button" variant="glass">
                {side}
              </Button>
            </TooltipTrigger>
            <TooltipContent side={side}>
              Positioned on the {side}.
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
