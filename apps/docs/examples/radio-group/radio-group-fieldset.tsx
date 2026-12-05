import {
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from "@glossy-ui/react";

const subscriptionPlans = [
  { value: "monthly", label: "Monthly", price: "$9.99 per month" },
  { value: "yearly", label: "Yearly", price: "$99.99 per year" },
  { value: "lifetime", label: "Lifetime", price: "$299.99 once" },
];

export function RadioGroupFieldset() {
  return (
    <FieldSet className="max-w-md">
      <FieldLegend id="subscription-plan-label">
        Subscription plan
      </FieldLegend>
      <FieldDescription id="subscription-plan-description">
        Yearly plans include two months free.
      </FieldDescription>
      <RadioGroup
        aria-describedby="subscription-plan-description"
        aria-labelledby="subscription-plan-label"
        defaultValue="yearly"
        name="subscription-plan"
      >
        {subscriptionPlans.map((plan) => {
          const id = `subscription-plan-${plan.value}`;
          return (
            <div className="flex items-center gap-glossy-3" key={plan.value}>
              <RadioGroupItem id={id} value={plan.value} />
              <FieldLabel htmlFor={id}>
                {plan.label} <span className="text-glossy-foreground/70">({plan.price})</span>
              </FieldLabel>
            </div>
          );
        })}
      </RadioGroup>
    </FieldSet>
  );
}
