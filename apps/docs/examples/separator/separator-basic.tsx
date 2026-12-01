import { Separator } from "@glossy-ui/react";

export function SeparatorBasic() {
  return (
    <div className="w-full max-w-md space-y-glossy-4">
      <p className="text-glossy-sm font-medium">Account details</p>
      <Separator />
      <p className="text-glossy-sm text-glossy-foreground/70">
        The default separator is horizontal and decorative.
      </p>
    </div>
  );
}
