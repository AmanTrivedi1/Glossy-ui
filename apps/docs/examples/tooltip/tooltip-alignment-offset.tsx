import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@glossy-ui/react";

const alignments = ["start", "center", "end"] as const;

export function TooltipAlignmentOffset() {
  return (
    <TooltipProvider delayDuration={100}>
      <div className="flex flex-wrap items-center justify-center gap-glossy-3">
        {alignments.map((align) => (
          <Tooltip key={align}>
            <TooltipTrigger asChild>
              <Button type="button" variant="glass">
                Align {align}
              </Button>
            </TooltipTrigger>
            <TooltipContent align={align} side="bottom" sideOffset={14}>
              {align} aligned with a 14px offset.
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
