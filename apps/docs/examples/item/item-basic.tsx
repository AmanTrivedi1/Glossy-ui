import { BadgeCheck } from "lucide-react";
import {
  Button,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@glossy-ui/react";

export function ItemBasic() {
  return (
    <Item className="max-w-xl" variant="outline">
      <ItemMedia variant="icon">
        <BadgeCheck aria-hidden="true" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Your profile has been verified.</ItemTitle>
        <ItemDescription>
          Your account is ready to use across your workspace.
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" type="button" variant="glass">
          View profile
        </Button>
      </ItemActions>
    </Item>
  );
}
