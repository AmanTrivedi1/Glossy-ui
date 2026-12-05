import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@glossy-ui/react";

export function ContextMenuShortcuts() {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <Button className="h-auto px-glossy-5 py-glossy-4" type="button" variant="glass">
          Right-click to edit
        </Button>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Undo <ContextMenuShortcut>⌘Z</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Redo <ContextMenuShortcut>⇧⌘Z</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Select all <ContextMenuShortcut>⌘A</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
