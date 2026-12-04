"use client";

import { CheckCircle2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@glossy-ui/react";

export function AlertBasic() {
  return (
    <Alert aria-labelledby="alert-basic-title" role="status" aria-live="polite">
      <AlertTitle id="alert-basic-title">
        <CheckCircle2 aria-hidden="true" className="text-glossy-primary" />
        Profile updated
      </AlertTitle>
      <AlertDescription>
        Your account details have been saved and are ready to use.
      </AlertDescription>
    </Alert>
  );
}
