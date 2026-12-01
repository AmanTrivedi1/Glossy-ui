"use client";

import { useRef } from "react";
import { Button, Input } from "@glossy-ui/react";

export function InputRef() {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex w-full max-w-sm flex-col gap-glossy-3">
      <Input aria-label="Ref target" placeholder="Focus me with the button" ref={inputRef} />
      <Button
        className="self-start"
        onClick={() => inputRef.current?.focus()}
        type="button"
      >
        Focus input
      </Button>
    </div>
  );
}
