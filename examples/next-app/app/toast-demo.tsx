"use client";

import { Button, toast } from "@glossy-ui/react";

export function ToastDemo() {
  return (
    <section
      aria-labelledby="toast-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2 className="text-glossy-xl font-semibold" id="toast-demo-heading">
          Toast
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          Notifications rendered by the app-level Toaster.
        </p>
      </div>
      <Button
        className="w-fit"
        onClick={() =>
          toast.add({
            title: "Changes saved",
            description: "Your updates are available.",
            type: "success",
          })
        }
        type="button"
      >
        Show toast
      </Button>
    </section>
  );
}
