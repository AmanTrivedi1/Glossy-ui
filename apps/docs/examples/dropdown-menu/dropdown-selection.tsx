"use client";

import { useState } from "react";
import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@glossy-ui/react";

export function DropdownSelection() {
  const [showToolbar, setShowToolbar] = useState(true);
  const [showStatusBar, setShowStatusBar] = useState(false);
  const [density, setDensity] = useState("comfortable");

  return (
    <div className="flex flex-col items-start gap-glossy-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button type="button" variant="glass">
            View options
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>Show</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            checked={showToolbar}
            onCheckedChange={(checked) => setShowToolbar(checked === true)}
          >
            Toolbar
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={showStatusBar}
            onCheckedChange={(checked) => setShowStatusBar(checked === true)}
          >
            Status bar
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Density</DropdownMenuLabel>
          <DropdownMenuRadioGroup onValueChange={setDensity} value={density}>
            <DropdownMenuRadioItem value="comfortable">
              Comfortable
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className="text-glossy-xs text-glossy-foreground/65">
        {showToolbar ? "Toolbar on" : "Toolbar off"} ·{" "}
        {showStatusBar ? "Status bar on" : "Status bar off"} · {density}
      </p>
    </div>
  );
}
