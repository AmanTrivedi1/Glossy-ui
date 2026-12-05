import { Sparkles } from "lucide-react";
import {
  Badge,
  Item,
  ItemContent,
  ItemDescription,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "@glossy-ui/react";

const models = [
  {
    description: "Everyday tasks and quick drafts.",
    name: "Studio Mini",
    tag: "Fast",
  },
  {
    description: "Deeper reasoning for complex work.",
    name: "Studio Pro",
    tag: "Advanced",
  },
];

export function ItemHeaderExample() {
  return (
    <div className="grid w-full max-w-xl gap-glossy-2">
      {models.map((model) => (
        <Item key={model.name} variant="outline">
          <ItemHeader>
            <span className="text-glossy-xs text-glossy-foreground/65">
              Suggested model
            </span>
            <Badge variant="secondary">{model.tag}</Badge>
          </ItemHeader>
          <ItemMedia variant="icon">
            <Sparkles aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{model.name}</ItemTitle>
            <ItemDescription>{model.description}</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  );
}
