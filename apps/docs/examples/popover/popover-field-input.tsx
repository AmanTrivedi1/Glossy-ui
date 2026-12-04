import {
  Button,
  Field,
  FieldDescription,
  FieldLabel,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@glossy-ui/react";

export function PopoverFieldInput() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button type="button" variant="glass">Edit email</Button></PopoverTrigger>
      <PopoverContent aria-label="Edit email" className="w-80">
        <Field>
          <FieldLabel htmlFor="popover-email">Email address</FieldLabel>
          <Input id="popover-email" name="email" type="email" defaultValue="hello@example.com" />
          <FieldDescription>Used for account notifications.</FieldDescription>
        </Field>
      </PopoverContent>
    </Popover>
  );
}
