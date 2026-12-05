import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@glossy-ui/react";
import { FolderKanban } from "lucide-react";

export function ItemDemo() {
  return (
    <section
      aria-labelledby="item-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2 className="text-glossy-xl font-semibold" id="item-demo-heading">
          Item consumer
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          Composable item rows imported from the public package entry point.
        </p>
      </div>
      <ItemGroup>
        <Item asChild variant="outline">
          <a className="no-underline" href="#project-atlas">
            <ItemMedia variant="icon">
              <FolderKanban aria-hidden="true" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Project Atlas</ItemTitle>
              <ItemDescription>Shared product workspace</ItemDescription>
            </ItemContent>
          </a>
        </Item>
      </ItemGroup>
    </section>
  );
}
