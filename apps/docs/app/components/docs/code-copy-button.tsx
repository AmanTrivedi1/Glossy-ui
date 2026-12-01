"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@glossy-ui/react";
import { Check, Copy } from "lucide-react";

export function CodeCopyButton({ code }: { code: string }) {
  const [copyStatus, setCopyStatus] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(
    () => () => {
      if (feedbackTimer.current !== undefined) {
        clearTimeout(feedbackTimer.current);
      }
    },
    [],
  );

  async function copyCode() {
    if (feedbackTimer.current !== undefined) {
      clearTimeout(feedbackTimer.current);
      feedbackTimer.current = undefined;
    }
    setIsCopied(false);
    setCopyStatus("");

    if (!navigator.clipboard?.writeText) {
      setCopyStatus("Clipboard access is unavailable. Select and copy the code.");
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
      setCopyStatus("Copied.");
      feedbackTimer.current = setTimeout(() => {
        setIsCopied(false);
        setCopyStatus("");
        feedbackTimer.current = undefined;
      }, 1500);
    } catch {
      setCopyStatus("Copy failed. Select and copy the code manually.");
    }
  }

  return (
    <div className="flex items-center gap-glossy-2">
      {copyStatus ? (
        <span
          aria-live="polite"
          className="sr-only text-glossy-xs text-glossy-foreground/65 sm:not-sr-only"
          role="status"
        >
          {copyStatus}
        </span>
      ) : null}
      <Button
        aria-label={isCopied ? "Copied" : "Copy code"}
        className="min-h-8 px-glossy-3 py-glossy-1 text-glossy-xs"
        onClick={copyCode}
        size="sm"
        title={isCopied ? "Copied" : "Copy code"}
        type="button"
        variant="glass"
      >
        {isCopied ? (
          <Check aria-hidden="true" className="size-4" />
        ) : (
          <Copy aria-hidden="true" className="size-4" />
        )}
      </Button>
    </div>
  );
}
