import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Kbd,
  KbdGroup,
} from "@glossy-ui/react";

export function KbdInputGroup() {
  return (
    <InputGroup aria-label="Project search" className="max-w-sm">
      <InputGroupInput aria-label="Search projects" placeholder="Search projects..." />
      <InputGroupAddon position="inline-end">
        <KbdGroup aria-hidden="true">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </InputGroupAddon>
    </InputGroup>
  );
}
