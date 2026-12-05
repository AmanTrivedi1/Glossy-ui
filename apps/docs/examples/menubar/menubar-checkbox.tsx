"use client";

import { useState } from "react";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarLabel,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@glossy-ui/react";

export function MenubarCheckbox() {
  const [showToolbar, setShowToolbar] = useState(true);
  const [showStatusBar, setShowStatusBar] = useState(false);

  return (
    <div className="grid justify-items-start gap-glossy-3">
      <Menubar aria-label="Editor options">
        <MenubarMenu value="view">
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarLabel>Workspace</MenubarLabel>
            <MenubarCheckboxItem
              checked={showToolbar}
              onCheckedChange={(checked) => setShowToolbar(checked === true)}
            >
              Toolbar
            </MenubarCheckboxItem>
            <MenubarCheckboxItem
              checked={showStatusBar}
              onCheckedChange={(checked) => setShowStatusBar(checked === true)}
            >
              Status bar
            </MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarCheckboxItem checked disabled>
              Always show tabs
            </MenubarCheckboxItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p className="m-0 text-glossy-xs text-glossy-foreground/65">
        Toolbar {showToolbar ? "on" : "off"} · Status bar{" "}
        {showStatusBar ? "on" : "off"}
      </p>
    </div>
  );
}
