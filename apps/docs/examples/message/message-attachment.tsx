import { FileText } from "lucide-react";
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@glossy-ui/react";

export function MessageAttachment() {
  return (
    <Message>
      <MessageAvatar>
        <div
          aria-hidden="true"
          className="grid size-10 place-items-center rounded-glossy-full border border-glossy-border bg-glossy-surface-raised text-glossy-xs font-medium"
        >
          OR
        </div>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>Oliver</MessageHeader>
        <div className="grid max-w-md gap-glossy-3 rounded-glossy-xl border border-glossy-border bg-glossy-surface-raised/70 p-glossy-4">
          <p className="m-0 text-glossy-sm leading-relaxed">
            I attached the updated project brief.
          </p>
          <Attachment className="max-w-full" size="sm">
            <AttachmentMedia>
              <FileText aria-hidden="true" />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>project-brief.pdf</AttachmentTitle>
              <AttachmentDescription>
                PDF document · 1.8 MB
              </AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        </div>
      </MessageContent>
    </Message>
  );
}
