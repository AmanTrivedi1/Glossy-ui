import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@glossy-ui/react";

export function InputGroupAction() {
  return (
    <InputGroup aria-label="Search">
      <InputGroupInput className="ml-2" aria-label="Search terms" placeholder="Search..." />
      <InputGroupAddon position="inline-end">
        <InputGroupButton type="button">Search</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
