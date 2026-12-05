"use client";

import { useState } from "react";
import {
  FieldDescription,
  FieldLabel,
  RadioGroup,
  RadioGroupItem,
} from "@glossy-ui/react";

const plans = [
  {
    value: "personal",
    label: "Personal",
    description: "For an individual project or side hustle.",
  },
  {
    value: "business",
    label: "Business",
    description: "For teams that need shared workspaces.",
  },
];

export function RadioGroupCards() {
  const [plan, setPlan] = useState("personal");

  return (
    <div className="grid max-w-md gap-glossy-3">
      <p className="font-medium" id="card-plan-label">
        Workspace type
      </p>
      <FieldDescription id="card-plan-description">
        Choose the workspace that suits your needs.
      </FieldDescription>
      <RadioGroup
        aria-describedby="card-plan-description"
        aria-labelledby="card-plan-label"
        name="workspace-type"
        onValueChange={setPlan}
        value={plan}
      >
        {plans.map((option) => {
          const id = `workspace-${option.value}`;
          const isSelected = plan === option.value;
          return (
            <div
              className={`flex items-start gap-glossy-3 rounded-glossy-lg border p-glossy-4 transition-colors ${
                isSelected
                  ? "border-glossy-primary bg-glossy-primary/5"
                  : "border-glossy-border bg-glossy-surface"
              }`}
              key={option.value}
            >
              <RadioGroupItem
                className="mt-0.5"
                id={id}
                value={option.value}
              />
              <div className="grid gap-glossy-1">
                <FieldLabel htmlFor={id}>{option.label}</FieldLabel>
                <FieldDescription>{option.description}</FieldDescription>
              </div>
            </div>
          );
        })}
      </RadioGroup>
    </div>
  );
}
