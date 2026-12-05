import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@glossy-ui/react";

export function ContextMenuGroups() {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <Button className="h-auto px-glossy-5 py-glossy-4" type="button" variant="glass">
          Right-click this image
        </Button>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>Image</ContextMenuLabel>
          <ContextMenuItem>View original</ContextMenuItem>
          <ContextMenuItem>Copy image</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuLabel>Organize</ContextMenuLabel>
          <ContextMenuItem>Add to collection</ContextMenuItem>
          <ContextMenuItem>Download</ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}
