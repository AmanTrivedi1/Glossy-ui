import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@glossy-ui/react";

export function InputGroupDemo() {
  return (
    <section className="grid gap-glossy-3 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-5 shadow-glossy-sm">
      <div>
        <h2 className="text-glossy-lg font-semibold">Input Group</h2>
        <p className="mt-glossy-1 text-glossy-sm text-glossy-foreground/70">
          A reusable Input with a prefix and composed action.
        </p>
      </div>
      <InputGroup aria-label="Search">
        <InputGroupAddon position="inline-start">
          <InputGroupText>Find</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Search terms" placeholder="Search..." />
        <InputGroupAddon position="inline-end">
          <InputGroupButton type="button">Search</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </section>
  );
}
