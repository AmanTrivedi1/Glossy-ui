import { Button, Empty, EmptyActions, EmptyDescription, EmptyHeader, EmptyTitle } from "@glossy-ui/react";

export function EmptyAction() {
  return (
    <Empty aria-labelledby="empty-action-title">
      <EmptyHeader>
        <EmptyTitle id="empty-action-title">No saved searches</EmptyTitle>
        <EmptyDescription>
          Save a search to return to the same results later.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyActions>
        <Button type="button">Create a search</Button>
      </EmptyActions>
    </Empty>
  );
}
