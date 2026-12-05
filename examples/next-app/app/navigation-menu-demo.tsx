import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@glossy-ui/react";

export function NavigationMenuDemo() {
  return (
    <section
      aria-labelledby="navigation-menu-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2
          className="text-glossy-xl font-semibold"
          id="navigation-menu-demo-heading"
        >
          Navigation Menu consumer
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A reusable site-navigation menu imported from the public package.
        </p>
      </div>
      <NavigationMenu aria-label="Consumer product navigation">
        <NavigationMenuList>
          <NavigationMenuItem value="product">
            <NavigationMenuTrigger>Product</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid w-72 gap-glossy-1">
                <NavigationMenuLink href="#overview">
                  Overview
                </NavigationMenuLink>
                <NavigationMenuLink href="#integrations">
                  Integrations
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#about">About</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </section>
  );
}
