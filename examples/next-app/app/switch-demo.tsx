"use client";

import { useState } from "react";
import { Field, FieldLabel, Switch } from "@glossy-ui/react";

export function SwitchDemo() {
  const [enabled, setEnabled] = useState(false);

  return (
    <section className="grid gap-glossy-4">
      <div className="grid gap-glossy-1">
        <h2 className="text-glossy-xl font-semibold">Switch</h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A reusable setting control from the Glossy UI package.
        </p>
      </div>
      <Field className="max-w-sm" orientation="horizontal">
        <FieldLabel htmlFor="consumer-switch">
          Enable email updates
        </FieldLabel>
        <Switch
          checked={enabled}
          id="consumer-switch"
          name="emailUpdates"
          onCheckedChange={setEnabled}
          value="enabled"
        />
      </Field>
      <output className="text-glossy-xs text-glossy-foreground/70">
        Email updates are {enabled ? "on" : "off"}.
      </output>
    </section>
  );
}
