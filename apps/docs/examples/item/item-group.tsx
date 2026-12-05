import { Plus } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Button,
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@glossy-ui/react";

const teammates = [
  { initials: "SC", name: "Sam Chen", email: "sam@example.com" },
  { initials: "MR", name: "Morgan Rivera", email: "morgan@example.com" },
  { initials: "AJ", name: "Alex Jordan", email: "alex@example.com" },
];

export function ItemGroupExample() {
  return (
    <div className="grid w-full max-w-xl gap-glossy-3">
      <ItemGroup aria-label="Project teammates" role="group">
        {teammates.map((teammate, index) => (
          <div key={teammate.email}>
            {index > 0 ? <ItemSeparator className="mb-glossy-2" /> : null}
            <Item className="px-glossy-2 py-glossy-2">
              <ItemMedia variant="avatar">
                <Avatar className="size-full">
                  <AvatarFallback>{teammate.initials}</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{teammate.name}</ItemTitle>
                <ItemDescription>{teammate.email}</ItemDescription>
              </ItemContent>
            </Item>
          </div>
        ))}
      </ItemGroup>
      <Button className="w-fit" size="sm" type="button" variant="glass">
        <Plus aria-hidden="true" className="size-4" />
        Invite teammate
      </Button>
    </div>
  );
}
