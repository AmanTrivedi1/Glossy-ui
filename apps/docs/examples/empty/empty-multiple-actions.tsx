import {
  Button,
  Empty,
  EmptyActions,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@glossy-ui/react";

export function EmptyMultipleActions() {
  return (
    <Empty aria-labelledby="empty-actions-title">
      <EmptyHeader>
        <EmptyTitle id="empty-actions-title">No files in this folder</EmptyTitle>
        <EmptyDescription>
          Upload a file or create a new document to get started.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyActions>
        <Button type="button" variant="glass">Browse files</Button>
        <Button type="button">New document</Button>
      </EmptyActions>
    </Empty>
  );
}
