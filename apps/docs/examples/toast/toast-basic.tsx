"use client";

import { Button, toast } from "@glossy-ui/react";

export function ToastBasic() {
  return (
    <Button
      onClick={() =>
        toast.add({
          title: "Event created",
          description: "Your event is ready to share.",
        })
      }
      type="button"
    >
      Show toast
    </Button>
  );
}
