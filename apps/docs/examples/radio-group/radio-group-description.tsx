import {
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from "@glossy-ui/react";

const frequencies = [
  {
    value: "daily",
    label: "Daily",
    description: "A brief summary delivered each day.",
  },
  {
    value: "weekly",
    label: "Weekly",
    description: "One roundup of updates each week.",
  },
  {
    value: "never",
    label: "Never",
    description: "Do not send me email updates.",
  },
];

export function RadioGroupDescription() {
  return (
    <FieldSet className="max-w-md">
      <FieldLegend id="frequency-label">Email frequency</FieldLegend>
      <FieldDescription id="frequency-description">
        Choose how often you would like to hear from us.
      </FieldDescription>
      <RadioGroup
        aria-describedby="frequency-description"
        aria-labelledby="frequency-label"
        defaultValue="weekly"
      >
        {frequencies.map((frequency) => {
          const id = `frequency-${frequency.value}`;
          const descriptionId = `${id}-description`;
          return (
            <div className="flex items-start gap-glossy-3" key={frequency.value}>
              <RadioGroupItem
                aria-describedby={descriptionId}
                className="mt-0.5"
                id={id}
                value={frequency.value}
              />
              <div className="grid gap-glossy-1">
                <FieldLabel htmlFor={id}>{frequency.label}</FieldLabel>
                <FieldDescription id={descriptionId}>
                  {frequency.description}
                </FieldDescription>
              </div>
            </div>
          );
        })}
      </RadioGroup>
    </FieldSet>
  );
}
