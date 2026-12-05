import { Check, FileSearch } from "lucide-react";
import { Marker, MarkerContent, MarkerIcon } from "@glossy-ui/react";

export function MarkerBasic() {
  return (
    <div className="grid gap-glossy-3">
      <Marker>
        <MarkerIcon>
          <Check />
        </MarkerIcon>
        <MarkerContent>Explored 4 files</MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <FileSearch />
        </MarkerIcon>
        <MarkerContent>Reviewed the component registry</MarkerContent>
      </Marker>
    </div>
  );
}
