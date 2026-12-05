import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@glossy-ui/react";

export function NavigationMenuRtl() {
  return (
    <div dir="rtl" lang="ar">
      <div className="flex min-h-80 w-full items-center justify-center">
        <NavigationMenu aria-label="التنقل الرئيسي" dir="rtl">
          <NavigationMenuList>
            <NavigationMenuItem value="platform">
              <NavigationMenuTrigger>المنصة</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-64 gap-glossy-1">
                  <NavigationMenuLink href="#overview">
                    نظرة عامة
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#features">
                    المزايا
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem value="resources">
              <NavigationMenuTrigger>المصادر</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-64 gap-glossy-1">
                  <NavigationMenuLink href="#guides">
                    الأدلة
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#support">
                    الدعم
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#contact">
                تواصل معنا
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </div>
  );
}
