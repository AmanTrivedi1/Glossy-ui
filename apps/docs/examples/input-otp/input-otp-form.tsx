"use client";

import { useState, type FormEvent } from "react";
import { Button, Field, FieldLabel, InputOTP } from "@glossy-ui/react";

export function InputOTPForm() {
  const [submittedCode, setSubmittedCode] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedCode(String(new FormData(event.currentTarget).get("code") ?? ""));
  };

  return (
    <form className="grid max-w-sm gap-glossy-3" onSubmit={handleSubmit}>
      <Field>
        <FieldLabel htmlFor="form-code">Verification code</FieldLabel>
        <InputOTP
          allowedPattern="[0-9]*"
          id="form-code"
          length={6}
          name="code"
          required
        />
      </Field>
      <Button type="submit">Verify</Button>
      <output className="text-glossy-sm text-glossy-foreground/70">
        Submitted code: {submittedCode || "none"}
      </output>
    </form>
  );
}
