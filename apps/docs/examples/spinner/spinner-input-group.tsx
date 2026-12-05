import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Spinner,
} from "@glossy-ui/react";

export function SpinnerInputGroup() {
  return (
    <InputGroup className="max-w-sm" aria-label="Email validation">
      <InputGroupInput
        aria-label="Email address"
        readOnly
        value="hello@example.com"
      />
      <InputGroupAddon position="inline-end">
        <Spinner aria-hidden="true" />
      </InputGroupAddon>
    </InputGroup>
  );
}
