import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@glossy-ui/react";

export function InputGroupSizes() {
  return (
    <div className="grid w-full max-w-md gap-glossy-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <InputGroup key={size} size={size} aria-label={`${size} size`}>
          <InputGroupAddon position="inline-start">
            <InputGroupText>kg</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            className="ml-2"
            aria-label={`${size} weight`}
            defaultValue="12"
            inputMode="decimal"
          />
        </InputGroup>
      ))}
    </div>
  );
}
