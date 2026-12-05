import { LoaderCircle } from "lucide-react";
import { Marker, MarkerContent, MarkerIcon } from "@glossy-ui/react";

export function MarkerStatus() {
  return (
    <Marker role="status">
      <MarkerIcon>
        <LoaderCircle className="animate-spin" />
      </MarkerIcon>
      <MarkerContent>Updating the workspace...</MarkerContent>
    </Marker>
  );
}
