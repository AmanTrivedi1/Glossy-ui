import {
  Field,
  FieldError,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@glossy-ui/react";

export function SelectInvalid() {
  return (
    <Field className="max-w-sm" data-invalid>
      <FieldLabel htmlFor="select-invalid-fruit">Fruit</FieldLabel>
      <Select name="fruit">
        <SelectTrigger
          aria-describedby="select-invalid-fruit-error"
          aria-invalid="true"
          id="select-invalid-fruit"
        >
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectContent>
      </Select>
      <FieldError id="select-invalid-fruit-error">
        Please select a fruit.
      </FieldError>
    </Field>
  );
}
