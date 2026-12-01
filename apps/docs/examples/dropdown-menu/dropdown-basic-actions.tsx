import { Archive, Copy, Pencil, Trash2 } from "lucide-react";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@glossy-ui/react";

export function DropdownBasicActions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="glass">
          Actions
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Document</DropdownMenuLabel>
        <DropdownMenuItem>
          <Pencil aria-hidden="true" className="size-4 shrink-0" />
          Edit
          <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Copy aria-hidden="true" className="size-4 shrink-0" />
          Duplicate
          <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Archive aria-hidden="true" className="size-4 shrink-0" />
          Archive
        </DropdownMenuItem>
        <DropdownMenuItem disabled>Share unavailable</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-glossy-danger">
          <Trash2 aria-hidden="true" className="size-4 shrink-0" />
          Delete
          <DropdownMenuShortcut>⌫</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
