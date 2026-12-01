import { Redo2, Save, Undo2 } from "lucide-react";
import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@glossy-ui/react";

const actions = [
  { icon: Undo2, label: "Undo" },
  { icon: Redo2, label: "Redo" },
  { icon: Save, label: "Save" },
];

export function TooltipToolbar() {
  return (
    <TooltipProvider delayDuration={450} skipDelayDuration={250}>
      <div aria-label="Document actions" className="flex gap-glossy-2" role="toolbar">
        {actions.map(({ icon: Icon, label }) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <Button
                aria-label={label}
                className="size-10 !px-0 !py-0"
                type="button"
                variant="glass"
              >
                <Icon aria-hidden="true" className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
