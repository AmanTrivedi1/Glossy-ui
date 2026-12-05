import { ArrowUpLeft } from "lucide-react";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@glossy-ui/react";

const links = [
  { description: "Manage your workspace details.", title: "Workspace settings" },
  { description: "Review members and permissions.", title: "Team access" },
];

export function ItemRtl() {
  return (
    <div dir="rtl" className="w-full max-w-xl">
      <ItemGroup aria-label="إعدادات مساحة العمل" role="group">
        {links.map((link) => (
          <Item
            asChild
            key={link.title}
            variant="outline"
          >
            <a className="no-underline" href="#settings">
              <ItemContent>
                <ItemTitle>{link.title}</ItemTitle>
                <ItemDescription>{link.description}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <ArrowUpLeft aria-hidden="true" className="size-4" />
              </ItemActions>
            </a>
          </Item>
        ))}
      </ItemGroup>
    </div>
  );
}
