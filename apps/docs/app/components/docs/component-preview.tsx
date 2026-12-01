"use client";

import { useId, useState, type ReactNode } from "react";
import { Button, Separator } from "@glossy-ui/react";

type ComponentPreviewProps = {
  children: ReactNode;
  codePanel: ReactNode;
  title: string;
};

export function ComponentPreview({
  children,
  codePanel,
  title,
}: ComponentPreviewProps) {
  const [showCode, setShowCode] = useState(false);
  const codeId = useId();

  return (
    <figure className="min-w-0 mb-glossy-2 overflow-hidden rounded-glossy-xl border border-glossy-border bg-glossy-surface/40">
      <div className="flex flex-wrap items-center justify-between gap-glossy-3 px-glossy-4 py-glossy-3">
        <figcaption className="text-glossy-sm font-medium">{title}</figcaption>
        <Button
          aria-controls={codeId}
          aria-expanded={showCode}
          className="min-h-8 px-glossy-3 py-glossy-1 text-glossy-xs"
          onClick={() => setShowCode((visible) => !visible)}
          size="sm"
          type="button"
          variant="glass"
        >
          {showCode ? "Hide code" : "View code"}
        </Button>
      </div>
      <Separator />
      <div className="flex min-h-36 min-w-0 items-center justify-center overflow-x-auto p-glossy-6 sm:min-h-44 sm:p-glossy-8">
        {children}
      </div>
      <div id={codeId} hidden={!showCode} className="p-glossy-2">
        {codePanel}
      </div>
    </figure>
  );
}
