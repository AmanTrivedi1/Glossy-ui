"use client";

import { Folder, House } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
} from "@glossy-ui/react";

export function SidebarRtl() {
  return (
    <SidebarProvider
      className="w-full overflow-hidden rounded-glossy-xl border border-glossy-border"
      style={{ height: "18rem", minHeight: "18rem" }}
    >
      <Sidebar collapsible="icon" dir="rtl" side="right" style={{ height: "18rem" }}>
        <SidebarContent>
          <nav aria-label="التنقل">
            <SidebarGroup>
              <SidebarGroupLabel>مساحة العمل</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive tooltip="الرئيسية">
                    <a href="#home">
                      <House aria-hidden="true" />
                      <span>الرئيسية</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="المشاريع">
                    <a href="#projects">
                      <Folder aria-hidden="true" />
                      <span>المشاريع</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </nav>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
    </SidebarProvider>
  );
}
