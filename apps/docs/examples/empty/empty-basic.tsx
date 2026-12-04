import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@glossy-ui/react";

export function EmptyBasic() {
  return (
    <Empty aria-labelledby="empty-basic-title">
      <EmptyHeader>
        <EmptyTitle id="empty-basic-title">No projects yet</EmptyTitle>
        <EmptyDescription>
          Projects you create will appear here.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
