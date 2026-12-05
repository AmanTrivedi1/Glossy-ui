"use client";

import { Button, toast } from "@glossy-ui/react";

function saveDraft() {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, 1200);
  });
}

export function ToastPromiseExample() {
  return (
    <Button
      onClick={() =>
        toast.promise(saveDraft(), {
          loading: "Saving draft...",
          success: "Draft saved.",
          error: "Could not save the draft.",
        })
      }
      type="button"
    >
      Save draft
    </Button>
  );
}
