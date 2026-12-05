"use client";

import { useState } from "react";
import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuTrigger,
} from "@glossy-ui/react";

export function ContextMenuRadio() {
  const [sort, setSort] = useState("name");

  return (
    <div className="grid gap-glossy-3">
      <ContextMenu>
        <ContextMenuTrigger asChild>
          <Button className="h-auto px-glossy-5 py-glossy-4" type="button" variant="glass">
            Right-click to sort
          </Button>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel>Sort files by</ContextMenuLabel>
          <ContextMenuRadioGroup onValueChange={setSort} value={sort}>
            <ContextMenuRadioItem value="name">Name</ContextMenuRadioItem>
            <ContextMenuRadioItem value="modified">Date modified</ContextMenuRadioItem>
            <ContextMenuRadioItem value="size">File size</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuContent>
      </ContextMenu>
      <p className="text-glossy-xs text-glossy-foreground/65">
        Current sort: {sort}
      </p>
    </div>
  );
}
