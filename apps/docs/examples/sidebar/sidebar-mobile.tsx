"use client";

import { Menu } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@glossy-ui/react";

export function SidebarMobile() {
  return (
    <SidebarProvider
      className="w-full overflow-hidden rounded-glossy-xl border border-glossy-border"
      style={{ height: "18rem", minHeight: "18rem" }}
    >
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive>
                  <a href="#home">
                    <span>Home</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="#activity">
                    <span>Activity</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="grid min-w-0 place-content-start gap-glossy-3 p-glossy-4">
        <SidebarTrigger aria-label="Toggle navigation">
          <Menu aria-hidden="true" className="size-4" />
        </SidebarTrigger>
        <p className="text-glossy-sm text-glossy-foreground/70">
          Resize to a phone-sized viewport to see the Sheet-backed drawer.
        </p>
      </SidebarInset>
    </SidebarProvider>
  );
}
