"use client";

import { CircleAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@glossy-ui/react";

export function AlertDestructive() {
  return (
    <Alert aria-labelledby="alert-destructive-title" variant="destructive">
      <AlertTitle id="alert-destructive-title">
        <CircleAlert aria-hidden="true" />
        Payment could not be processed
      </AlertTitle>
      <AlertDescription>
        Check that your payment details are current, then try again.
      </AlertDescription>
    </Alert>
  );
}
