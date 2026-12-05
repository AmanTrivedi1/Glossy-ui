import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@glossy-ui/react";

const submenuSides = ["top", "right", "bottom", "left"] as const;

export function ContextMenuSides() {
  return (
    <div className="grid grid-cols-2 gap-glossy-3">
      {submenuSides.map((side) => (
        <ContextMenu key={side}>
          <ContextMenuTrigger asChild>
            <Button className="h-auto px-glossy-4 py-glossy-3" type="button" variant="glass">
              {side} submenu
            </Button>
          </ContextMenuTrigger>
          <ContextMenuContent align="start" side={side}>
            <ContextMenuItem>Open</ContextMenuItem>
            <ContextMenuItem>Rename</ContextMenuItem>
            <ContextMenuItem>Move to archive</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      ))}
    </div>
  );
}
