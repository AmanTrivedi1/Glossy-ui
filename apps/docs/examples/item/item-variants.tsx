import { Item, ItemContent, ItemDescription, ItemTitle } from "@glossy-ui/react";

const variants = [
  {
    name: "Default",
    description: "Transparent, borderless surface.",
    variant: "default",
  },
  {
    name: "Outline",
    description: "A fine border defines the item edge.",
    variant: "outline",
  },
  {
    name: "Muted",
    description: "A soft raised surface for secondary content.",
    variant: "muted",
  },
] as const;

export function ItemVariants() {
  return (
    <div className="grid w-full max-w-xl gap-glossy-2">
      {variants.map(({ description, name, variant }) => (
        <Item key={variant} variant={variant}>
          <ItemContent>
            <ItemTitle>{name} variant</ItemTitle>
            <ItemDescription>{description}</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  );
}
