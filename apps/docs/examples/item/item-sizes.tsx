import { Item, ItemContent, ItemDescription, ItemTitle } from "@glossy-ui/react";

const sizes = ["default", "sm", "xs"] as const;

export function ItemSizes() {
  return (
    <div className="grid w-full max-w-xl gap-glossy-2">
      {sizes.map((size) => (
        <Item key={size} size={size} variant="outline">
          <ItemContent>
            <ItemTitle>{size === "default" ? "Default" : size.toUpperCase()} size</ItemTitle>
            <ItemDescription>
              Compact content density for different layouts.
            </ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  );
}
