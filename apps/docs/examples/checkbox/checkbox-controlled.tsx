"use client";

import { useState } from "react";
import { Checkbox, FieldLabel } from "@glossy-ui/react";

export function CheckboxControlled() {
  const [checked, setChecked] = useState(false);

  return (
    <div className="grid max-w-sm gap-glossy-3">
      <div className="flex items-center gap-glossy-3">
        <Checkbox
          checked={checked}
          id="save-preference"
          onCheckedChange={(nextChecked) => setChecked(nextChecked === true)}
        />
        <FieldLabel htmlFor="save-preference">
          Remember this preference
        </FieldLabel>
      </div>
      <output className="text-glossy-xs text-glossy-foreground/70">
        Preference is {checked ? "saved" : "not saved"}.
      </output>
    </div>
  );
}
