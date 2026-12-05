import { ShieldAlert } from "lucide-react";
import {
  Button,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@glossy-ui/react";

export function ItemIcon() {
  return (
    <Item className="max-w-xl" variant="muted">
      <ItemMedia variant="icon">
        <ShieldAlert aria-hidden="true" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>New login detected</ItemTitle>
        <ItemDescription>
          A sign-in from an unrecognized device needs your attention.
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" type="button" variant="glass">
          Review
        </Button>
      </ItemActions>
    </Item>
  );
}
