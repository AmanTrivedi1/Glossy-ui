import { Badge, Spinner } from "@glossy-ui/react";

export function SpinnerBadge() {
  return (
    <div className="flex flex-wrap items-center gap-glossy-3">
      <Badge>
        <Spinner aria-hidden="true" />
        Syncing
      </Badge>
      <Badge variant="secondary">
        <Spinner aria-hidden="true" />
        Updating
      </Badge>
      <Badge variant="outline">
        <Spinner aria-hidden="true" />
        Processing
      </Badge>
    </div>
  );
}
