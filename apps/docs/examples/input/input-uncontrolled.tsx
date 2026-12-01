import { Field, FieldLabel, Input } from "@glossy-ui/react";

export function InputUncontrolled() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="uncontrolled-project-name">Project name</FieldLabel>
      <Input
        defaultValue="Glossy UI"
        id="uncontrolled-project-name"
        name="projectName"
      />
    </Field>
  );
}
