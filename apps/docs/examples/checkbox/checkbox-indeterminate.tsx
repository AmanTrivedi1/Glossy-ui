"use client";

import { useState } from "react";
import { Button, Checkbox, FieldLabel } from "@glossy-ui/react";

export function CheckboxIndeterminate() {
  const [checked, setChecked] = useState<boolean | "indeterminate">(
    "indeterminate",
  );

  return (
    <div className="grid max-w-sm gap-glossy-3">
      <div className="flex items-center gap-glossy-3">
        <Checkbox
          checked={checked}
          id="select-all"
          onCheckedChange={setChecked}
        />
        <FieldLabel htmlFor="select-all">Select all files</FieldLabel>
      </div>
      <p className="text-glossy-xs text-glossy-foreground/70">
        {checked === "indeterminate"
          ? "Some files are selected."
          : checked
            ? "All files are selected."
            : "No files are selected."}
      </p>
      <Button
        className="w-fit"
        onClick={() => setChecked("indeterminate")}
        size="sm"
        type="button"
        variant="glass"
      >
        Restore partial selection
      </Button>
    </div>
  );
}
