"use client";

import { useState } from "react";
import {
  Button,
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@glossy-ui/react";

export function ContextMenuCheckboxes() {
  const [showGrid, setShowGrid] = useState(true);
  const [showGuides, setShowGuides] = useState(false);

  return (
    <div className="grid gap-glossy-3">
      <ContextMenu>
        <ContextMenuTrigger asChild>
          <Button className="h-auto px-glossy-5 py-glossy-4" type="button" variant="glass">
            Right-click canvas settings
          </Button>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel>Canvas</ContextMenuLabel>
          <ContextMenuCheckboxItem
            checked={showGrid}
            onCheckedChange={(checked) => setShowGrid(checked === true)}
          >
            Show grid
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem
            checked={showGuides}
            onCheckedChange={(checked) => setShowGuides(checked === true)}
          >
            Show guides
          </ContextMenuCheckboxItem>
          <ContextMenuSeparator />
          <ContextMenuCheckboxItem defaultChecked>Snap to grid</ContextMenuCheckboxItem>
        </ContextMenuContent>
      </ContextMenu>
      <p className="text-glossy-xs text-glossy-foreground/65">
        Grid {showGrid ? "on" : "off"} · Guides {showGuides ? "on" : "off"}
      </p>
    </div>
  );
}
