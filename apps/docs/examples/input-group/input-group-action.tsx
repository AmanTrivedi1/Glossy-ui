import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@glossy-ui/react";

export function InputGroupAction() {
  return (
    <InputGroup aria-label="Search">
      <InputGroupInput aria-label="Search terms" placeholder="Search..." />
      <InputGroupAddon position="inline-end">
        <InputGroupButton type="button">Search</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
