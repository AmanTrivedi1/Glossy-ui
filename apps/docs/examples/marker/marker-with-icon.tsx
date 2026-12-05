import { BookOpenCheck, GitBranch, Search } from "lucide-react";
import { Marker, MarkerContent, MarkerIcon } from "@glossy-ui/react";

export function MarkerWithIcon() {
  return (
    <div className="grid gap-glossy-3">
      <Marker>
        <MarkerIcon>
          <GitBranch />
        </MarkerIcon>
        <MarkerContent>Switched to a new branch</MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <Search />
        </MarkerIcon>
        <MarkerContent>Explored 4 related files</MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <BookOpenCheck />
        </MarkerIcon>
        <MarkerContent>Reviewed the implementation notes</MarkerContent>
      </Marker>
    </div>
  );
}
