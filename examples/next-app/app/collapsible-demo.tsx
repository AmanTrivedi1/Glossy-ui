"use client";

import { ChevronDown } from "lucide-react";
import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@glossy-ui/react";

export function CollapsibleDemo() {
  return (
    <section
      aria-labelledby="collapsible-demo-heading"
      className="grid gap-glossy-3 rounded-glossy-xl border border-glossy-border bg-glossy-surface/50 p-glossy-5"
    >
      <div>
        <h2
          className="text-glossy-lg font-semibold"
          id="collapsible-demo-heading"
        >
          Collapsible consumer integration
        </h2>
        <p className="mt-glossy-1 text-glossy-sm text-glossy-foreground/70">
          A reusable disclosure imported from the public package entry point.
        </p>
      </div>
      <Collapsible>
        <CollapsibleTrigger asChild>
          <Button
            className="group w-full justify-between"
            type="button"
            variant="glass"
          >
            View integration details
            <ChevronDown
              aria-hidden="true"
              className="size-4 transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none"
            />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-glossy-3 text-glossy-sm leading-relaxed text-glossy-foreground/75">
          This Next.js application consumes the workspace package without
          relying on documentation-app code or Next.js APIs in the component
          library.
        </CollapsibleContent>
      </Collapsible>
    </section>
  );
}
