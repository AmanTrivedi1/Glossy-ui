import { Bell } from "lucide-react";
import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@glossy-ui/react";

export function TooltipIconButton() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            aria-label="Notifications"
            className="size-10 !px-0 !py-0"
            type="button"
            variant="glass"
          >
            <Bell aria-hidden="true" className="size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>View notifications</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
