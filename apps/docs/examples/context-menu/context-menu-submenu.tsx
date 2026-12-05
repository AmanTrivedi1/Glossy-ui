import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@glossy-ui/react";

export function ContextMenuSubmenu() {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <Button className="h-auto px-glossy-5 py-glossy-4" type="button" variant="glass">
          Right-click to share
        </Button>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Copy link</ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>Share with</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Project team</ContextMenuItem>
            <ContextMenuItem>Specific people</ContextMenuItem>
            <ContextMenuItem>Anyone with the link</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
      </ContextMenuContent>
    </ContextMenu>
  );
}
