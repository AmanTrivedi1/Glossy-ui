"use client";

import { FileCode2 } from "lucide-react";
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@glossy-ui/react";

const sizes = ["default", "sm", "xs"] as const;

export function AttachmentSizes() {
  return (
    <div className="grid gap-glossy-3">
      {sizes.map((size) => (
        <Attachment key={size} size={size}>
          <AttachmentMedia>
            <FileCode2 aria-hidden="true" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>message-renderer.tsx</AttachmentTitle>
            <AttachmentDescription>
              TypeScript · 12 KB · {size}
            </AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      ))}
    </div>
  );
}
