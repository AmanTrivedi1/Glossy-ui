"use client";

import { ExternalLink, FileSearch, X } from "lucide-react";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@glossy-ui/react";

export function AttachmentTriggerExample() {
  return (
    <Attachment className="max-w-xl">
      <AttachmentTrigger
        asChild
        aria-label="Open the research summary"
      >
        <a href="#research-summary">
          <span className="sr-only">Open the research summary</span>
        </a>
      </AttachmentTrigger>
      <AttachmentMedia>
        <FileSearch aria-hidden="true" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>research-summary.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · Preview available</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction
          aria-label="Remove research-summary.pdf"
          type="button"
        >
          <X aria-hidden="true" />
        </AttachmentAction>
        <span aria-hidden="true" className="text-glossy-foreground/60">
          <ExternalLink size={16} />
        </span>
      </AttachmentActions>
    </Attachment>
  );
}
