"use client";

import { useState } from "react";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@glossy-ui/react";

export function MenubarDemo() {
  const [message, setMessage] = useState("Choose a document command.");

  return (
    <section
      aria-labelledby="menubar-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2 className="text-glossy-xl font-semibold" id="menubar-demo-heading">
          Menubar consumer
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A keyboard-operable desktop command bar from the public package.
        </p>
      </div>
      <Menubar aria-label="Consumer document commands">
        <MenubarMenu value="file">
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={() => setMessage("Created a new document.")}>
              New document
            </MenubarItem>
            <MenubarItem onSelect={() => setMessage("Opening a document.")}>
              Open…
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem onSelect={() => setMessage("Document saved.")}>
              Save
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="edit">
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={() => setMessage("Last action undone.")}>
              Undo
            </MenubarItem>
            <MenubarItem onSelect={() => setMessage("Last action repeated.")}>
              Redo
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p className="m-0 text-glossy-xs text-glossy-foreground/70" role="status">
        {message}
      </p>
    </section>
  );
}
