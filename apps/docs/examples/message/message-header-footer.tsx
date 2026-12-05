import {
  Avatar,
  AvatarFallback,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@glossy-ui/react";

export function MessageHeaderFooter() {
  return (
    <Message>
      <MessageAvatar>
        <Avatar aria-hidden="true" size="sm">
          <AvatarFallback>OR</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>
          <span>Oliver Reed</span>
          <span className="font-normal text-glossy-foreground/60">
            Support
          </span>
        </MessageHeader>
        <div className="max-w-prose rounded-glossy-xl border border-glossy-border bg-glossy-surface-raised/70 px-glossy-4 py-glossy-3 text-glossy-sm leading-relaxed">
          The fix is deployed. Please refresh and try again.
        </div>
        <MessageFooter>
          <span>Read</span>
          <time dateTime="2026-12-05T09:58">9:58 AM</time>
        </MessageFooter>
      </MessageContent>
    </Message>
  );
}
