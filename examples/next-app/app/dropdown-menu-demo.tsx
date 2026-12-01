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
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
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

export function DropdownMenuDemo() {
  const [workspace, setWorkspace] = useState<(typeof workspaces)[number]>(
    workspaces[0],
  );
  const [notifications, setNotifications] = useState(true);
  const [density, setDensity] = useState("comfortable");

  return (
    <div className="grid gap-glossy-4">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            className="h-auto w-full max-w-80 justify-between rounded-glossy-xl px-glossy-3 py-glossy-2"
            type="button"
            variant="glass"
          >
            <span className="flex items-center gap-glossy-3 text-start">
              <span className="grid size-9 place-items-center rounded-glossy-lg bg-glossy-primary text-glossy-primary-foreground">
                <WorkspaceIcon className="size-5" name={workspace.icon} />
              </span>
              <span className="grid gap-glossy-1">
                <span className="text-glossy-sm font-semibold">
                  {workspace.name}
                </span>
                <span className="text-glossy-xs text-glossy-foreground/65">
                  {workspace.description}
                </span>
              </span>
            </span>
            <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-80">
          <DropdownMenuLabel>Switch workspace</DropdownMenuLabel>
          {workspaces.map((option) => (
            <DropdownMenuItem
              key={option.name}
              onSelect={() => setWorkspace(option)}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-glossy-md border border-glossy-border bg-glossy-surface-raised">
                <WorkspaceIcon name={option.icon} />
              </span>
              <span className="grid min-w-0 gap-glossy-1">
                <span className="truncate font-medium">{option.name}</span>
                <span className="truncate text-glossy-xs text-glossy-foreground/65">
                  {option.description}
                </span>
              </span>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Plus aria-hidden="true" className="size-4 shrink-0" />
            Add workspace
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem
            checked={notifications}
            onCheckedChange={(checked) => setNotifications(checked === true)}
          >
            Notifications
          </DropdownMenuCheckboxItem>
          <DropdownMenuRadioGroup onValueChange={setDensity} value={density}>
            <DropdownMenuRadioItem value="comfortable">
              Comfortable density
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="compact">
              Compact density
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Workspace settings</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Manage members</DropdownMenuItem>
              <DropdownMenuItem>Configure access</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className="text-glossy-xs text-glossy-foreground/65">
        {notifications ? "Notifications enabled" : "Notifications disabled"} ·{" "}
        {density} layout
      </p>
    </div>
  );
}
