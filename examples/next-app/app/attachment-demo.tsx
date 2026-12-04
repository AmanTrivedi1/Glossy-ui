"use client";

import { FileText, X } from "lucide-react";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@glossy-ui/react";

export function AttachmentDemo() {
  return (
    <section
      aria-labelledby="attachment-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2
          className="text-glossy-xl font-semibold"
          id="attachment-demo-heading"
        >
          Attachment
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A composable file row imported from the public package entry point.
        </p>
      </div>
      <Attachment>
        <AttachmentMedia>
          <FileText aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>project-brief.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 1.2 MB · Ready to share</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction
            aria-label="Remove project-brief.pdf"
            type="button"
          >
            <X aria-hidden="true" />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </section>
  );
}
