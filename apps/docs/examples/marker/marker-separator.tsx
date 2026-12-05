import { Marker, MarkerContent } from "@glossy-ui/react";

export function MarkerSeparator() {
  return (
    <div className="grid w-full gap-glossy-4">
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <p className="m-0 text-glossy-sm text-glossy-foreground/70">
        Activity after this point belongs to today.
      </p>
    </div>
  );
}
