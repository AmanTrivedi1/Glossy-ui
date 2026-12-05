import { FileText } from "lucide-react";
import { Marker, MarkerContent, MarkerIcon } from "@glossy-ui/react";

export function MarkerBorder() {
  return (
    <div className="w-full">
      <Marker variant="border">
        <MarkerIcon>
          <FileText />
        </MarkerIcon>
        <MarkerContent>Opened implementation notes</MarkerContent>
      </Marker>
    </div>
  );
}
