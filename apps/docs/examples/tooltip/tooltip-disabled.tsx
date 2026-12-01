import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@glossy-ui/react";

export function TooltipDisabled() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            aria-disabled="true"
            className="cursor-not-allowed opacity-50"
            type="button"
            variant="glass"
          >
            Publish
          </Button>
        </TooltipTrigger>
        <TooltipContent>Publishing is unavailable until you save.</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
