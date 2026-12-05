import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Spinner,
} from "@glossy-ui/react";

export function SpinnerEmpty() {
  return (
    <Empty aria-busy="true" aria-labelledby="spinner-empty-title">
      <EmptyHeader>
        <EmptyMedia>
          <Spinner aria-hidden="true" className="size-8" />
        </EmptyMedia>
        <EmptyTitle id="spinner-empty-title">Processing your request</EmptyTitle>
        <EmptyDescription>
          Please wait while we finish this task.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
