"use client";

import { useState } from "react";
import { Field, FieldLabel, Input } from "@glossy-ui/react";

export function InputControlled() {
  const [value, setValue] = useState("");

  return (
    <div className="grid w-full max-w-sm gap-glossy-2">
      <Field>
        <FieldLabel htmlFor="controlled-name">Your name</FieldLabel>
        <Input
          id="controlled-name"
          onChange={(event) => setValue(event.target.value)}
          value={value}
        />
      </Field>
      <p className="text-glossy-xs text-glossy-foreground/65">
        Current value: {value || "—"}
      </p>
    </div>
  );
}
