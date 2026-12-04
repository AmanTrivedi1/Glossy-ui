"use client";

import { useState } from "react";
import { Checkbox, FieldLabel } from "@glossy-ui/react";

export function CheckboxDemo() {
  const [checked, setChecked] = useState(false);

  return (
    <section className="grid gap-glossy-4">
      <div className="grid gap-glossy-1">
        <h2 className="text-glossy-xl font-semibold">Checkbox</h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A reusable, form-ready choice control from the Glossy UI package.
        </p>
      </div>
      <div className="flex items-center gap-glossy-3">
        <Checkbox
          checked={checked}
          id="consumer-checkbox"
          name="productUpdates"
          onCheckedChange={(nextChecked) => setChecked(nextChecked === true)}
          value="subscribed"
        />
        <FieldLabel htmlFor="consumer-checkbox">
          Receive product updates
        </FieldLabel>
      </div>
      <output className="text-glossy-xs text-glossy-foreground/70">
        Product updates are {checked ? "enabled" : "disabled"}.
      </output>
    </section>
  );
}
