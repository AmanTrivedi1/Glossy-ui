"use client";

import { useState } from "react";
import { InputOTP } from "@glossy-ui/react";

export function InputOTPControlled() {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState("Enter the code to continue.");

  return (
    <div className="grid gap-glossy-3">
      <InputOTP
        aria-label="Controlled verification code"
        length={6}
        onComplete={() => setStatus("The code is complete.")}
        onValueChange={(nextValue) => {
          setValue(nextValue);
          setStatus("Enter the code to continue.");
        }}
        value={value}
      />
      <p className="text-glossy-sm text-glossy-foreground/70">
        {status} Current value: {value || "empty"}
      </p>
    </div>
  );
}
