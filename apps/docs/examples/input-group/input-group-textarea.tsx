import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@glossy-ui/react";

export function InputGroupTextareaExample() {
  return (
    <InputGroup aria-label="Message">
      <InputGroupAddon position="block-start">
        <InputGroupText>Message</InputGroupText>
      </InputGroupAddon>
      <InputGroupTextarea
        aria-label="Message"
        placeholder="Write a message..."
        rows={4}
      />
      <InputGroupAddon position="block-end">
        <InputGroupText>Keep it concise.</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  );
}
