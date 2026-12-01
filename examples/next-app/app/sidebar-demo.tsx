"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@glossy-ui/react";

function SidebarStatus() {
  const { isMobile, state } = useSidebar();
  return (
    <p aria-live="polite" className="text-glossy-sm text-glossy-foreground/70">
      {isMobile ? "Mobile drawer" : `Desktop ${state} sidebar`}
    </p>
  );
}

export function SidebarDemo() {
  return (
    <section className="grid gap-glossy-4">
      <div className="grid gap-glossy-1">
        <h2 className="text-glossy-xl font-semibold">Sidebar</h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          The public package import works in this independent Next.js consumer.
        </p>
      </div>
      <SidebarProvider
        className="overflow-hidden rounded-glossy-xl border border-glossy-border"
        style={{ height: "24rem", minHeight: "24rem" }}
      >
        <Sidebar collapsible="icon" style={{ height: "24rem" }}>
          <SidebarHeader>
            <p className="px-glossy-2 py-glossy-1 font-semibold">
              Consumer app
            </p>
          </SidebarHeader>
          <SidebarContent>
            <nav aria-label="Consumer navigation">
              <SidebarGroup>
                <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive tooltip="Overview">
                      <a href="#consumer-overview">
                        <span>Overview</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="Preferences">
                      <a href="#consumer-preferences">
                        <span>Preferences</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            </nav>
          </SidebarContent>
          <SidebarFooter>
            <p className="px-glossy-2 text-glossy-xs text-glossy-foreground/65">
              Reusable outside the docs app
            </p>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="grid min-w-0 content-start gap-glossy-3 p-glossy-4">
          <SidebarTrigger aria-label="Toggle navigation">
            Toggle navigation
          </SidebarTrigger>
          <SidebarStatus />
        </SidebarInset>
      </SidebarProvider>
    </section>
  );
}
