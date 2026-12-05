"use client";

import {
  Field,
  FieldDescription,
  FieldLabel,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@glossy-ui/react";

export function SelectDemo() {
  return (
    <section className="grid gap-glossy-3">
      <h2 className="text-glossy-xl font-semibold">Select</h2>
      <Field className="max-w-sm">
        <FieldLabel htmlFor="example-theme">Theme</FieldLabel>
        <Select defaultValue="system" name="theme">
          <SelectTrigger id="example-theme">
            <SelectValue placeholder="Choose a theme" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Appearance</SelectLabel>
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="dark">Dark</SelectItem>
              <SelectItem value="system">System</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <FieldDescription>Choose how the application should look.</FieldDescription>
      </Field>
    </section>
  );
}
