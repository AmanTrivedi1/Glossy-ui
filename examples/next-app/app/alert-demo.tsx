"use client";

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  Button,
} from "@glossy-ui/react";

export function AlertDemo() {
  return (
    <section
      aria-labelledby="alert-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2 className="text-glossy-xl font-semibold" id="alert-demo-heading">
          Alert
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A reusable callout imported from the public package entry point.
        </p>
      </div>
      <Alert aria-labelledby="alert-demo-title" role="status" aria-live="polite">
        <AlertTitle id="alert-demo-title">Workspace backup complete</AlertTitle>
        <AlertDescription>
          Your latest backup is available and can be restored from settings.
        </AlertDescription>
        <AlertAction>
          <Button size="sm" type="button" variant="glass">
            View
          </Button>
        </AlertAction>
      </Alert>
    </section>
  );
}
