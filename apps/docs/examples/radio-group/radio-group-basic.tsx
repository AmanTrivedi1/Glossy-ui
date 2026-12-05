import {
  FieldLabel,
  RadioGroup,
  RadioGroupItem,
} from "@glossy-ui/react";

const plans = [
  { value: "starter", label: "Starter" },
  { value: "team", label: "Team" },
  { value: "enterprise", label: "Enterprise" },
];

export function RadioGroupBasic() {
  return (
    <div className="grid max-w-sm gap-glossy-3">
      <p className="font-medium" id="plan-label">
        Choose a plan
      </p>
      <RadioGroup
        aria-labelledby="plan-label"
        defaultValue="starter"
        name="plan"
      >
        {plans.map((plan) => {
          const id = `plan-${plan.value}`;
          return (
            <div className="flex items-center gap-glossy-3" key={plan.value}>
              <RadioGroupItem id={id} value={plan.value} />
              <FieldLabel htmlFor={id}>{plan.label}</FieldLabel>
            </div>
          );
        })}
      </RadioGroup>
    </div>
  );
}
