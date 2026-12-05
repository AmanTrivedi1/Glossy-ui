import {
  Avatar,
  AvatarFallback,
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@glossy-ui/react";

export function ItemAvatar() {
  return (
    <Item className="max-w-xl" variant="outline">
      <ItemMedia variant="avatar">
        <Avatar className="size-full">
          <AvatarFallback>ER</AvatarFallback>
        </Avatar>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Evil Rabbit</ItemTitle>
        <ItemDescription>Last active five months ago</ItemDescription>
      </ItemContent>
    </Item>
  );
}
