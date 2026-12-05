import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink as GlossyNavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@glossy-ui/react";

export function NavigationMenuLinkComposition() {
  return (
    <div className="flex min-h-80 w-full items-center justify-center">
      <NavigationMenu aria-label="Learning navigation">
        <NavigationMenuList>
          <NavigationMenuItem value="learn">
            <NavigationMenuTrigger>Learn</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid w-80 gap-glossy-2">
                <GlossyNavigationMenuLink asChild>
                  <a
                    className="grid items-start gap-glossy-1"
                    href="#getting-started"
                  >
                    <span className="font-medium">Getting started</span>
                    <span className="text-glossy-xs text-glossy-foreground/70">
                      Set up a workspace in a few simple steps.
                    </span>
                  </a>
                </GlossyNavigationMenuLink>
                <GlossyNavigationMenuLink asChild>
                  <a
                    className="grid items-start gap-glossy-1"
                    href="#component-library"
                  >
                    <span className="font-medium">Component library</span>
                    <span className="text-glossy-xs text-glossy-foreground/70">
                      Explore patterns for building polished interfaces.
                    </span>
                  </a>
                </GlossyNavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
