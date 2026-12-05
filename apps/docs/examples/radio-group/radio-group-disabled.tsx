import {
  FieldLabel,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from "@glossy-ui/react";

const billingPeriods = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

export function RadioGroupDisabled() {
  return (
    <FieldSet className="max-w-sm">
      <FieldLegend id="billing-label">Billing period</FieldLegend>
      <RadioGroup
        aria-labelledby="billing-label"
        defaultValue="yearly"
        disabled
      >
        {billingPeriods.map((period) => {
          const id = `billing-${period.value}`;
          return (
            <div className="flex items-center gap-glossy-3" key={period.value}>
              <RadioGroupItem id={id} value={period.value} />
              <FieldLabel htmlFor={id}>{period.label}</FieldLabel>
            </div>
          );
        })}
      </RadioGroup>
    </FieldSet>
  );
}
