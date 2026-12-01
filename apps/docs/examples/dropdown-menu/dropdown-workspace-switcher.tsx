"use client";

import { useState } from "react";
import {
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  Plus,
  UserRound,
} from "lucide-react";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@glossy-ui/react";

const workspaceIcons = {
  studio: Building2,
  product: BriefcaseBusiness,
  personal: UserRound,
};

const workspaces = [
  { name: "Acme Studio", description: "Design team", icon: "studio" },
  { name: "Northstar", description: "Product workspace", icon: "product" },
  { name: "Personal", description: "Your private space", icon: "personal" },
] as const;

type WorkspaceIconName = keyof typeof workspaceIcons;

function WorkspaceIcon({
  name,
  className = "size-4",
}: {
  name: WorkspaceIconName;
  className?: string;
}) {
  const Icon = workspaceIcons[name];
  return <Icon aria-hidden="true" className={className} />;
}

export function DropdownWorkspaceSwitcher() {
  const [selectedWorkspace, setSelectedWorkspace] = useState<
    (typeof workspaces)[number]
  >(workspaces[0]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className="h-auto w-full max-w-72 justify-between rounded-glossy-xl px-glossy-3 py-glossy-2"
          type="button"
          variant="glass"
        >
          <span className="flex items-center gap-glossy-3 text-start">
            <span className="grid size-9 place-items-center rounded-glossy-lg bg-glossy-primary text-glossy-primary-foreground">
              <WorkspaceIcon className="size-5" name={selectedWorkspace.icon} />
            </span>
            <span className="grid gap-glossy-1">
              <span className="text-glossy-sm font-semibold">
                {selectedWorkspace.name}
              </span>
              <span className="text-glossy-xs text-glossy-foreground/65">
                {selectedWorkspace.description}
              </span>
            </span>
          </span>
          <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72">
        <DropdownMenuLabel>Switch workspace</DropdownMenuLabel>
        {workspaces.map((workspace) => (
          <DropdownMenuItem
            key={workspace.name}
            onSelect={() => setSelectedWorkspace(workspace)}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-glossy-md border border-glossy-border bg-glossy-surface-raised">
              <WorkspaceIcon name={workspace.icon} />
            </span>
            <span className="grid min-w-0 gap-glossy-1">
              <span className="truncate font-medium">{workspace.name}</span>
              <span className="truncate text-glossy-xs text-glossy-foreground/65">
                {workspace.description}
              </span>
            </span>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Plus aria-hidden="true" className="size-4 shrink-0" />
          Add workspace
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
