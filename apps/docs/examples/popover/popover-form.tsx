"use client";

import {
  Button,
  Field,
  FieldLabel,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@glossy-ui/react";

export function PopoverForm() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button type="button" variant="glass">Add a note</Button>
      </PopoverTrigger>
      <PopoverContent aria-label="Add a note form" className="w-72">
        <form className="grid gap-glossy-3" onSubmit={(event) => event.preventDefault()}>
          <Field>
            <FieldLabel htmlFor="popover-note">Note</FieldLabel>
            <Input id="popover-note" name="note" placeholder="Write a note" />
          </Field>
          <Button type="submit" size="sm">Save note</Button>
        </form>
      </PopoverContent>
    </Popover>
  );
}
