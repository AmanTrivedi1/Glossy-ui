"use client";

import { CircleHelp, Save } from "lucide-react";
import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@glossy-ui/react";

export function TooltipDemo() {
  return (
    <section className="grid gap-glossy-4">
      <div className="grid gap-glossy-1">
        <h2 className="text-glossy-xl font-semibold">Tooltip</h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          Reusable tooltips work with workspace components in a consumer app.
        </p>
      </div>
      <TooltipProvider delayDuration={250}>
        <div className="flex flex-wrap items-center gap-glossy-3">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button type="button" variant="glass">
                Save document
              </Button>
            </TooltipTrigger>
            <TooltipContent>Save your current changes.</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                aria-label="Help"
                className="size-10 !px-0 !py-0"
                type="button"
                variant="glass"
              >
                <CircleHelp aria-hidden="true" className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <span className="inline-flex items-center gap-glossy-2">
                <Save aria-hidden="true" className="size-3.5" />
                Short, supplemental help.
              </span>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    </section>
  );
}
