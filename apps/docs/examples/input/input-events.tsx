"use client";

import { useState } from "react";
import { Field, FieldLabel, Input } from "@glossy-ui/react";

export function InputEvents() {
  const [value, setValue] = useState("");
  const [lastEvent, setLastEvent] = useState("No interaction yet");

  return (
    <div className="grid w-full max-w-sm gap-glossy-2">
      <Field>
        <FieldLabel htmlFor="event-input">Type or focus this field</FieldLabel>
        <Input
          id="event-input"
          onBlur={() => setLastEvent("blur")}
          onChange={(event) => {
            setValue(event.target.value);
            setLastEvent("change");
          }}
          onFocus={() => setLastEvent("focus")}
          onKeyDown={(event) => setLastEvent(`keydown: ${event.key}`)}
          onKeyUp={(event) => setLastEvent(`keyup: ${event.key}`)}
          value={value}
        />
      </Field>
      <p aria-live="polite" className="text-glossy-xs text-glossy-foreground/65">
        Last event: {lastEvent}
      </p>
    </div>
  );
}
