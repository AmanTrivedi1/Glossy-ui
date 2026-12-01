import { LogOut, Settings, UserRound } from "lucide-react";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@glossy-ui/react";

export function DropdownAccountMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className="h-auto justify-start rounded-glossy-full p-glossy-1 pe-glossy-4"
          type="button"
          variant="glass"
        >
          <span className="grid size-9 place-items-center rounded-glossy-full bg-glossy-primary text-glossy-sm font-semibold text-glossy-primary-foreground">
            AM
          </span>
          <span className="text-glossy-sm">Avery Morgan</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="font-normal">
          <span className="grid gap-glossy-1">
            <span className="text-glossy-sm font-semibold text-glossy-foreground">
              Avery Morgan
            </span>
            <span className="text-glossy-xs font-normal text-glossy-foreground/65">
              avery@example.com
            </span>
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <UserRound aria-hidden="true" className="size-4 shrink-0" />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings aria-hidden="true" className="size-4 shrink-0" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOut aria-hidden="true" className="size-4 shrink-0" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
