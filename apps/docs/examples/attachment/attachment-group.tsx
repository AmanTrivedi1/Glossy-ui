"use client";

import { FileArchive, FileText, Image } from "lucide-react";
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@glossy-ui/react";

const files = [
  { icon: FileText, name: "briefing-notes.pdf", details: "PDF · 1.4 MB" },
  { icon: Image, name: "workspace.png", details: "PNG · 820 KB" },
  { icon: FileArchive, name: "project-assets.zip", details: "ZIP · 8.6 MB" },
];

export function AttachmentGroupExample() {
  return (
    <AttachmentGroup
      aria-label="Project attachments"
      className="pb-glossy-2"
      tabIndex={0}
    >
      {files.map(({ details, icon: Icon, name }) => (
        <Attachment key={name}>
          <AttachmentMedia>
            <Icon aria-hidden="true" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{name}</AttachmentTitle>
            <AttachmentDescription>{details}</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      ))}
    </AttachmentGroup>
  );
}
