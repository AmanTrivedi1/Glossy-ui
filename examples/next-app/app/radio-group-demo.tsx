"use client";

import { useState } from "react";
import { FieldLabel, RadioGroup, RadioGroupItem } from "@glossy-ui/react";

const notificationMethods = [
  { value: "email", label: "Email" },
  { value: "text", label: "Text message" },
  { value: "none", label: "No notifications" },
];

export function RadioGroupDemo() {
  const [method, setMethod] = useState("email");

  return (
    <section className="grid gap-glossy-4">
      <div className="grid gap-glossy-1">
        <h2 className="text-glossy-xl font-semibold">Radio Group</h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A reusable, form-ready single-choice control from the Glossy UI
          package.
        </p>
      </div>
      <RadioGroup
        aria-label="Notification method"
        onValueChange={setMethod}
        value={method}
      >
        {notificationMethods.map((option) => {
          const id = `consumer-notification-${option.value}`;
          return (
            <div className="flex items-center gap-glossy-3" key={option.value}>
              <RadioGroupItem id={id} value={option.value} />
              <FieldLabel htmlFor={id}>{option.label}</FieldLabel>
            </div>
          );
        })}
      </RadioGroup>
      <output className="text-glossy-xs text-glossy-foreground/70">
        Selected method: {method}
      </output>
    </section>
  );
}
