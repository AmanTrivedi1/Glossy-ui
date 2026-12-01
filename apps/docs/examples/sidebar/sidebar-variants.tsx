"use client";

import { PanelLeft, PanelTop } from "lucide-react";
import {
  Button,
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
  type SidebarCollapsible,
  type SidebarVariant,
} from "@glossy-ui/react";
import { useState } from "react";

export function SidebarVariants() {
  const [variant, setVariant] = useState<SidebarVariant>("sidebar");
  const [collapsible, setCollapsible] =
    useState<SidebarCollapsible>("icon");

  return (
    <div className="grid w-full gap-glossy-3">
      <div
        aria-label="Sidebar variant"
        className="flex min-w-0 max-w-full flex-nowrap items-center gap-glossy-2 overflow-x-auto"
        role="group"
      >
        <span className="shrink-0 whitespace-nowrap text-glossy-xs font-medium">
          Variant:
        </span>
        {(["sidebar", "floating", "inset"] as const).map((value) => (
          <Button
            aria-pressed={variant === value}
            className="min-h-8 shrink-0 rounded-glossy-md px-glossy-2 py-glossy-1 text-glossy-xs shadow-none"
            key={value}
            onClick={() => setVariant(value)}
            type="button"
            size="sm"
            style={{
              backgroundColor:
                variant === value
                  ? "var(--glossy-surface-raised)"
                  : "transparent",
              borderColor:
                variant === value ? "var(--glossy-border)" : "transparent",
              color: "var(--glossy-foreground)",
              boxShadow: "none",
            }}
          >
            {value}
          </Button>
        ))}
      </div>
      <div
        aria-label="Sidebar collapse mode"
        className="flex min-w-0 max-w-full flex-nowrap items-center gap-glossy-2 overflow-x-auto"
        role="group"
      >
        <span className="shrink-0 whitespace-nowrap text-glossy-xs font-medium">
          Collapse mode:
        </span>
        {(["offcanvas", "icon", "none"] as const).map((value) => (
          <Button
            aria-pressed={collapsible === value}
            className="min-h-8 shrink-0 rounded-glossy-md px-glossy-2 py-glossy-1 text-glossy-xs shadow-none"
            key={value}
            onClick={() => setCollapsible(value)}
            type="button"
            size="sm"
            style={{
              backgroundColor:
                collapsible === value
                  ? "var(--glossy-surface-raised)"
                  : "transparent",
              borderColor:
                collapsible === value ? "var(--glossy-border)" : "transparent",
              color: "var(--glossy-foreground)",
              boxShadow: "none",
            }}
          >
            {value}
          </Button>
        ))}
      </div>
      <SidebarProvider
        className="w-full overflow-hidden rounded-glossy-xl border border-glossy-border"
        style={{ height: "16rem", minHeight: "16rem" }}
      >
        <Sidebar
          collapsible={collapsible}
          variant={variant}
          style={{ height: "16rem" }}
        >
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>View options</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive tooltip="Overview">
                    <PanelTop aria-hidden="true" />
                    <span>Overview</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="flex min-w-0 items-center justify-center">
          <SidebarTrigger aria-label="Toggle navigation">
            <PanelLeft aria-hidden="true" className="size-4" />
          </SidebarTrigger>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
