"use client";

import { useState } from "react";
import { InputOTP } from "@glossy-ui/react";

export function InputOTPDemo() {
  const [code, setCode] = useState("");
  const [complete, setComplete] = useState(false);

  return (
    <section className="grid gap-glossy-3 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-5 shadow-glossy-sm">
      <div>
        <h2 className="text-glossy-lg font-semibold">Input OTP</h2>
        <p className="mt-glossy-1 text-glossy-sm text-glossy-foreground/70">
          A single form input rendered as accessible visual slots.
        </p>
      </div>
      <InputOTP
        aria-label="Consumer verification code"
        length={6}
        onComplete={() => setComplete(true)}
        onValueChange={(value) => {
          setCode(value);
          setComplete(false);
        }}
        value={code}
      />
      <p className="text-glossy-xs text-glossy-foreground/65" aria-live="polite">
        {complete ? "Code complete." : `${code.length} of 6 digits entered.`}
      </p>
    </section>
  );
}
