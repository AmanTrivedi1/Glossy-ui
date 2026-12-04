import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@glossy-ui/react";

export function InputGroupBasic() {
  return (
    <InputGroup aria-label="Website address">
      <InputGroupAddon position="inline-start">
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Domain" placeholder="example.com" />
    </InputGroup>
  );
}
