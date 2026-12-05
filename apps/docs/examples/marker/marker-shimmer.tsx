import { LoaderCircle } from "lucide-react";
import { Marker, MarkerContent, MarkerIcon } from "@glossy-ui/react";

export function MarkerShimmer() {
  return (
    <Marker role="status">
      <MarkerIcon>
        <LoaderCircle className="animate-spin" />
      </MarkerIcon>
      <MarkerContent className="animate-pulse">
        Thinking through the next step...
      </MarkerContent>
    </Marker>
  );
}
