import { Button, Spinner } from "@glossy-ui/react";

export function SpinnerButton() {
  return (
    <Button aria-busy="true" disabled>
      <Spinner aria-hidden="true" />
      Saving changes
    </Button>
  );
}
