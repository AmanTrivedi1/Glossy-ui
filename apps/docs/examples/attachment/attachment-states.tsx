"use client";

import { AlertCircle, Check, Clock3, FileText } from "lucide-react";
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@glossy-ui/react";

const uploads = [
  {
    description: "Uploading · 64%",
    icon: FileText,
    name: "design-system.zip",
    state: "uploading" as const,
  },
  {
    description: "Preparing preview",
    icon: Clock3,
    name: "market-research.pdf",
    state: "processing" as const,
  },
  {
    description: "Upload failed. Try again.",
    icon: AlertCircle,
    name: "financial-model.xlsx",
    state: "error" as const,
  },
  {
    description: "Uploaded · 1.8 MB",
    icon: Check,
    name: "quarterly-report.pdf",
    state: "done" as const,
  },
];

export function AttachmentStates() {
  return (
    <div className="grid gap-glossy-3">
      {uploads.map(({ description, icon: Icon, name, state }) => (
        <Attachment key={name} state={state}>
          <AttachmentMedia>
            <Icon aria-hidden="true" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{name}</AttachmentTitle>
            <AttachmentDescription>{description}</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      ))}
    </div>
  );
}
