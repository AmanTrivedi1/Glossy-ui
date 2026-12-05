"use client";

import { useState } from "react";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@glossy-ui/react";

export function ContextMenuDemo() {
  const [lastAction, setLastAction] = useState("No action selected");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Context Menu consumer</CardTitle>
        <CardDescription>
          Right-click or long-press the file button to show its actions.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid justify-items-start gap-glossy-3">
        <ContextMenu>
          <ContextMenuTrigger asChild>
            <Button type="button" variant="glass">
              project-notes.md
            </Button>
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem onSelect={() => setLastAction("Opened file")}>
              Open
            </ContextMenuItem>
            <ContextMenuItem onSelect={() => setLastAction("Copied file link")}>
              Copy link
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem
              onSelect={() => setLastAction("Moved file to trash")}
              variant="destructive"
            >
              Move to trash
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
        <p aria-live="polite" className="text-glossy-xs text-glossy-foreground/65">
          {lastAction}
        </p>
      </CardContent>
    </Card>
  );
}
