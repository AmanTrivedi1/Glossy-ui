import { MoreHorizontal } from "lucide-react";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@glossy-ui/react";

export function ItemDropdown() {
  return (
    <Item className="max-w-xl" variant="outline">
      <ItemMedia variant="icon">
        <span aria-hidden="true" className="font-semibold">
          P
        </span>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Product roadmap</ItemTitle>
        <ItemDescription>Updated a few minutes ago</ItemDescription>
      </ItemContent>
      <ItemActions>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              aria-label="Open product roadmap actions"
              size="sm"
              type="button"
              variant="glass"
            >
              <MoreHorizontal aria-hidden="true" className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Rename</DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
            <DropdownMenuItem className="text-glossy-danger">
              Move to archive
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ItemActions>
    </Item>
  );
}
