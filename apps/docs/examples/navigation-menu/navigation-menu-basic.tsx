import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  Separator,
} from "@glossy-ui/react";

export function NavigationMenuBasic() {
  return (
    <div className="flex min-h-80 w-full items-center justify-center">
      <NavigationMenu aria-label="Product navigation">
        <NavigationMenuList>
          <NavigationMenuItem value="platform">
            <NavigationMenuTrigger>Platform</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid w-72 gap-glossy-2">
                <NavigationMenuLink
                  className="flex align-center items-center gap-glossy-1"
                  href="#love">
                  <span className="font-medium">Made With</span>
                  <Separator className="ml-2" orientation="vertical" />
                  <span className="text-glossy-xs text-glossy-foreground/70">
                    Love 💖
                  </span>
                </NavigationMenuLink>
                <NavigationMenuLink
                  className="flex align-center items-center gap-glossy-1"
                  href="#Aman"
                >
                  <span className="font-medium">Made By</span>
                  <Separator className="ml-1" orientation="vertical" />
                  <span className="text-glossy-xs text-glossy-foreground/70">
                    Aman
                  </span>
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value="resources">
            <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid w-64 gap-glossy-1">
                <NavigationMenuLink href="#guides">Guides</NavigationMenuLink>
                <NavigationMenuLink href="#changelog">
                  Changelog
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#pricing">Pricing</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
