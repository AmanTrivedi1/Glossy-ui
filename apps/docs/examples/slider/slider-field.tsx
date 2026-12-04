import { Field, FieldDescription, FieldLabel, Slider } from "@glossy-ui/react";

export function SliderField() {
  return (
    <Field className="max-w-sm">
      <FieldLabel id="quality-label">Image quality</FieldLabel>
      <Slider
        aria-describedby="quality-description"
        aria-labelledby="quality-label"
        defaultValue={[75]}
        max={100}
        min={0}
      />
      <FieldDescription id="quality-description">
        Higher quality uses more storage.
      </FieldDescription>
    </Field>
  );
}
