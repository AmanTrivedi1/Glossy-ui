import {
  Button,
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@glossy-ui/react";

export function TooltipBasic() {
  return (
    <TooltipProvider delayDuration={350}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button type="button" variant="glass">
            Hover or focus me
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          Helpful context appears without taking focus.
          <TooltipArrow />
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
