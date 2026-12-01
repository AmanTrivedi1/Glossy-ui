"use client";

import {
  Command,
  Files,
  House,
  PanelLeft,
  Settings,
  Users,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@glossy-ui/react";

const links = [
  { href: "#overview", label: "Overview", icon: House, active: true },
  { href: "#projects", label: "Projects", icon: Files },
  { href: "#team", label: "Team", icon: Users },
];

export function SidebarBasic() {
  return (
    <SidebarProvider
      className="w-full overflow-hidden rounded-glossy-xl border border-glossy-border"
      style={{ height: "20rem", minHeight: "20rem" }}
    >
      <Sidebar collapsible="icon" style={{ height: "20rem" }}>
        <SidebarHeader>
          <div className="flex items-center gap-glossy-2 px-glossy-2 py-glossy-1">
            <Command aria-hidden="true" className="size-5 text-glossy-primary" />
            <span className="font-semibold">Northstar</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <nav aria-label="Workspace navigation">
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarMenu>
                {links.map(({ active, href, icon: Icon, label }) => (
                  <SidebarMenuItem key={href}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={label}
                    >
                      <a href={href}>
                        <Icon aria-hidden="true" />
                        <span>{label}</span>
                      </a>
                    </SidebarMenuButton>
                    {label === "Projects" ? (
                      <SidebarMenuBadge>4</SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </nav>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Settings">
                <a href="#settings">
                  <Settings aria-hidden="true" />
                  <span>Settings</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="flex min-w-0 flex-col">
        <header className="flex min-h-14 items-center gap-glossy-3 border-b border-glossy-border px-glossy-4">
          <SidebarTrigger aria-label="Toggle navigation">
            <PanelLeft aria-hidden="true" className="size-4" />
          </SidebarTrigger>
          <span className="text-glossy-sm font-medium">Overview</span>
        </header>
        <div className="flex flex-1 items-center justify-center p-glossy-4 text-center text-glossy-sm text-glossy-foreground/65">
          A reusable navigation frame, ready for your content.
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
