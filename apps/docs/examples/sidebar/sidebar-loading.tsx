"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarProvider,
} from "@glossy-ui/react";

export function SidebarLoading() {
  return (
    <SidebarProvider
      className="w-full overflow-hidden rounded-glossy-xl border border-glossy-border"
      style={{ height: "18rem", minHeight: "18rem" }}
    >
      <Sidebar collapsible="none" style={{ height: "18rem" }}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Loading navigation</SidebarGroupLabel>
            <SidebarMenu aria-busy="true" aria-label="Loading navigation">
              {Array.from({ length: 4 }, (_, index) => (
                <SidebarMenuItem key={index}>
                  <SidebarMenuSkeleton showIcon={index !== 3} />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
