import { Copy, Download, ExternalLink, Pencil } from "lucide-react";
import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@glossy-ui/react";

export function ContextMenuIcons() {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <Button className="h-auto px-glossy-5 py-glossy-4" type="button" variant="glass">
          Right-click this link
        </Button>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
          Open link
        </ContextMenuItem>
        <ContextMenuItem>
          <Copy aria-hidden="true" className="size-4 shrink-0" />
          Copy address
        </ContextMenuItem>
        <ContextMenuItem>
          <Pencil aria-hidden="true" className="size-4 shrink-0" />
          Edit link
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>
          <Download aria-hidden="true" className="size-4 shrink-0" />
          Download target
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
