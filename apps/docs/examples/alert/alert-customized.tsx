"use client";

import { Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@glossy-ui/react";

export function AlertCustomized() {
  return (
    <Alert
      aria-labelledby="alert-customized-title"
      className="border-glossy-primary/35 shadow-glossy-sm"
      role="status"
      aria-live="polite"
    >
      <AlertTitle id="alert-customized-title">
        <Sparkles aria-hidden="true" className="text-glossy-primary" />
        A smoother way to organize projects
      </AlertTitle>
      <AlertDescription>
        Your workspace now supports saved views for frequently used filters.
      </AlertDescription>
    </Alert>
  );
}
