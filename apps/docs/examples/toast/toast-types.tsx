"use client";

import { Button, toast } from "@glossy-ui/react";

const types = ["success", "info", "warning", "error", "loading"] as const;

export function ToastTypes() {
  return (
    <div className="flex flex-wrap gap-glossy-2">
      {types.map((type) => (
        <Button
          key={type}
          onClick={() =>
            toast.add({
              title: `${type[0].toUpperCase()}${type.slice(1)} notification`,
              description: "A status icon and semantic color identify the type.",
              type,
              timeout: type === "loading" ? 0 : undefined,
            })
          }
          type="button"
          variant="glass"
        >
          {type}
        </Button>
      ))}
    </div>
  );
}
