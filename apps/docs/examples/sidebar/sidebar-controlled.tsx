"use client";

import { PanelLeft } from "lucide-react";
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
  useSidebar,
} from "@glossy-ui/react";
import { useState } from "react";

function SidebarState() {
  const { open, state } = useSidebar();
  return (
    <p aria-live="polite" className="text-glossy-sm text-glossy-foreground/70">
      Controlled state: {state} ({open ? "open" : "closed"})
    </p>
  );
}

export function SidebarControlled() {
  const [open, setOpen] = useState(true);

  return (
    <SidebarProvider
      className="w-full overflow-hidden rounded-glossy-xl border border-glossy-border"
      keyboardShortcut={false}
      onOpenChange={setOpen}
      open={open}
      style={{ height: "18rem", minHeight: "18rem" }}
    >
      <Sidebar collapsible="icon" style={{ height: "18rem" }}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive tooltip="Overview">
                  Overview
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="grid min-w-0 content-center justify-items-center gap-glossy-3 p-glossy-4">
        <SidebarTrigger aria-label="Toggle navigation">
          <PanelLeft aria-hidden="true" className="size-4" />
        </SidebarTrigger>
        <SidebarState />
      </SidebarInset>
    </SidebarProvider>
  );
}
