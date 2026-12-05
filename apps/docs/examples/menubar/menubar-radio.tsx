"use client";

import { useState } from "react";
import {
  Menubar,
  MenubarContent,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarTrigger,
} from "@glossy-ui/react";

export function MenubarRadio() {
  const [density, setDensity] = useState("comfortable");

  return (
    <div className="grid justify-items-start gap-glossy-3">
      <Menubar aria-label="Editor settings">
        <MenubarMenu value="view">
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarLabel>Density</MenubarLabel>
            <MenubarRadioGroup onValueChange={setDensity} value={density}>
              <MenubarRadioItem value="comfortable">
                Comfortable
              </MenubarRadioItem>
              <MenubarRadioItem value="compact">Compact</MenubarRadioItem>
              <MenubarRadioItem value="spacious">Spacious</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p className="m-0 text-glossy-xs text-glossy-foreground/65">
        Current density: {density}
      </p>
    </div>
  );
}
