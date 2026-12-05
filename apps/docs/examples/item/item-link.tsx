import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@glossy-ui/react";

export function ItemLink() {
  return (
    <div className="grid w-full max-w-xl gap-glossy-2">
      <Item
        asChild
        className="no-underline"
        variant="outline"
      >
        <Link href="/docs">
          <ItemMedia variant="icon">
            <BookOpen aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Visit the documentation</ItemTitle>
            <ItemDescription>
              Explore guides and component references.
            </ItemDescription>
          </ItemContent>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 shrink-0 text-glossy-foreground/60"
          />
        </Link>
      </Item>
      <Item asChild className="no-underline" variant="muted">
        <a
          href="https://react.dev"
          rel="noreferrer"
          target="_blank"
        >
          <ItemContent>
            <ItemTitle>React documentation</ItemTitle>
            <ItemDescription>
              Opens the official React website in a new tab.
            </ItemDescription>
          </ItemContent>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 shrink-0 text-glossy-foreground/60"
          />
        </a>
      </Item>
    </div>
  );
}
