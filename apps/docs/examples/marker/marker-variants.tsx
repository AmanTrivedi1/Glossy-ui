import { Marker, MarkerContent } from "@glossy-ui/react";

export function MarkerVariants() {
  return (
    <div className="grid w-full gap-glossy-5">
      <Marker variant="default">
        <MarkerContent>Review started</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerContent>Updated 3 files</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Latest activity</MarkerContent>
      </Marker>
    </div>
  );
}
