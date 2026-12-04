"use client";

import { Info } from "lucide-react";
import { Alert, AlertAction, AlertDescription, AlertTitle, Button } from "@glossy-ui/react";

export function AlertActionExample() {
  return (
    <Alert aria-labelledby="alert-action-title" role="status" aria-live="polite">
      <AlertTitle id="alert-action-title">
        <Info aria-hidden="true" className="text-glossy-primary" />
        Automatic backups are available
      </AlertTitle>
      <AlertDescription>
        Turn on weekly backups to keep a recoverable copy of your workspace.
      </AlertDescription>
      <AlertAction>
        <Button size="sm" type="button" variant="glass">
          Enable
        </Button>
      </AlertAction>
    </Alert>
  );
}
