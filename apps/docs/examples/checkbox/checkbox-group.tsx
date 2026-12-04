import {
  Checkbox,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@glossy-ui/react";

const panels = [
  ["activity", "Activity"],
  ["projects", "Projects"],
  ["billing", "Billing"],
];

export function CheckboxGroup() {
  return (
    <FieldSet
      aria-describedby="dashboard-panels-description"
      className="max-w-sm"
    >
      <FieldLegend>Dashboard panels</FieldLegend>
      <FieldDescription id="dashboard-panels-description">
        Choose which sections appear in your workspace.
      </FieldDescription>
      <FieldGroup className="gap-glossy-3">
        {panels.map(([value, label]) => {
          const id = `panel-${value}`;

          return (
            <div className="flex items-center gap-glossy-3" key={value}>
              <Checkbox
                defaultChecked={value === "activity"}
                id={id}
                name="panels"
                value={value}
              />
              <FieldLabel htmlFor={id}>{label}</FieldLabel>
            </div>
          );
        })}
      </FieldGroup>
    </FieldSet>
  );
}
