import { Separator } from "@glossy-ui/react";

export function SeparatorAccessibility() {
  return (
    <div className="w-full max-w-md space-y-glossy-3">
      <p className="text-glossy-sm">
        Decorative separator (hidden from assistive technology)
      </p>
      <Separator />
      <p className="text-glossy-sm">
        Semantic separator (announced with its orientation)
      </p>
      <Separator
        aria-label="End of the semantic separator example"
        decorative={false}
      />
    </div>
  );
}
