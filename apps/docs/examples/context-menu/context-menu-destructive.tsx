import { Archive, Pencil, Share2, Trash2 } from "lucide-react";
import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@glossy-ui/react";

export function ContextMenuDestructive() {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <Button className="h-auto px-glossy-5 py-glossy-4" type="button" variant="glass">
          Right-click project
        </Button>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Pencil aria-hidden="true" className="size-4 shrink-0" />
          Rename
        </ContextMenuItem>
        <ContextMenuItem>
          <Share2 aria-hidden="true" className="size-4 shrink-0" />
          Share
        </ContextMenuItem>
        <ContextMenuItem>
          <Archive aria-hidden="true" className="size-4 shrink-0" />
          Archive
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <Trash2 aria-hidden="true" className="size-4 shrink-0" />
          Delete project
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
