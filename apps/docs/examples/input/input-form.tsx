"use client";

import { useState } from "react";
import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
} from "@glossy-ui/react";

export function InputForm() {
  const [submittedName, setSubmittedName] = useState("");
  const [submittedReference, setSubmittedReference] = useState("");
  const [nameError, setNameError] = useState("");

  return (
    <div className="grid w-full max-w-sm gap-glossy-3">
      <form
        className="grid gap-glossy-3"
        onReset={() => {
          setSubmittedName("");
          setSubmittedReference("");
          setNameError("");
        }}
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          const name = String(formData.get("name") ?? "");
          if (name.toLowerCase() === "admin") {
            setNameError("Choose a different display name.");
            setSubmittedName("");
            setSubmittedReference("");
            return;
          }
          setNameError("");
          setSubmittedName(name);
          setSubmittedReference(String(formData.get("reference") ?? ""));
        }}
      >
        <FieldGroup>
          <Field data-invalid={nameError ? true : undefined}>
            <FieldLabel htmlFor="form-name">Name</FieldLabel>
            <Input
              aria-describedby={
                nameError
                  ? "form-name-description form-name-error"
                  : "form-name-description"
              }
              aria-invalid={nameError ? true : undefined}
              autoComplete="name"
              defaultValue="Ada"
              id="form-name"
              minLength={2}
              name="name"
              onChange={() => setNameError("")}
              required
            />
            <FieldDescription id="form-name-description">
              At least two characters; “admin” is reserved.
            </FieldDescription>
            <FieldError
              errors={nameError ? [nameError] : undefined}
              id="form-name-error"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="form-email">Email</FieldLabel>
            <Input
              autoComplete="email"
              id="form-email"
              name="email"
              required
              type="email"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="form-reference">Read-only reference</FieldLabel>
            <Input
              defaultValue="GLS-2026-001"
              id="form-reference"
              name="reference"
              readOnly
            />
          </Field>
          <Field data-disabled>
            <FieldLabel htmlFor="form-disabled-token">Disabled code</FieldLabel>
            <Input
              defaultValue="not-submitted"
              disabled
              id="form-disabled-token"
              name="disabledToken"
            />
          </Field>
        </FieldGroup>
        <div className="flex flex-wrap gap-glossy-2">
          <Button type="submit">Submit</Button>
          <Button type="reset" variant="glass">
            Reset
          </Button>
        </div>
      </form>
      {submittedName && submittedReference ? (
        <p className="text-glossy-xs" role="status">
          Submitted for {submittedName} with reference {submittedReference}.
        </p>
      ) : null}
    </div>
  );
}
