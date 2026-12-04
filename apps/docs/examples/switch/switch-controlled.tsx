"use client";

import { useState } from "react";
import { Field, FieldLabel, Switch } from "@glossy-ui/react";

export function SwitchControlled() {
  const [enabled, setEnabled] = useState(false);

  return (
    <div className="grid gap-glossy-2">
      <Field className="max-w-sm" orientation="horizontal">
        <FieldLabel htmlFor="switch-controlled">Quiet hours</FieldLabel>
        <Switch
          checked={enabled}
          id="switch-controlled"
          onCheckedChange={setEnabled}
        />
      </Field>
      <output className="text-glossy-xs text-glossy-foreground/70">
        Quiet hours are {enabled ? "on" : "off"}.
      </output>
    </div>
  );
}
