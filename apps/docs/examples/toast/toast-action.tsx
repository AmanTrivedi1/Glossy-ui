"use client";

import { Button, toast } from "@glossy-ui/react";

export function ToastActionExample() {
  return (
    <Button
      onClick={() => {
        const id = toast.add({
          title: "File moved to trash",
          description: "You can undo this action.",
          actionProps: {
            children: "Undo",
            onClick: () => {
              toast.close(id);
              toast.add({
                title: "File restored",
                description: "The file is back in its original location.",
                type: "success",
              });
            },
          },
        });
      }}
      type="button"
    >
      Move file to trash
    </Button>
  );
}
