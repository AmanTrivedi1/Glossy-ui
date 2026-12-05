import {
  Avatar,
  AvatarFallback,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@glossy-ui/react";

export function MessageActions() {
  return (
    <Message>
      <MessageAvatar>
        <Avatar aria-hidden="true" size="sm">
          <AvatarFallback>OL</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>Olivia</MessageHeader>
        <div className="max-w-prose rounded-glossy-xl border border-glossy-border bg-glossy-surface-raised/70 px-glossy-4 py-glossy-3 text-glossy-sm leading-relaxed">
          I can walk you through the release notes.
        </div>
        <MessageFooter>
          <a
            className="inline-flex min-h-8 items-center justify-center rounded-glossy-full glossy-glass px-glossy-3 py-glossy-2 text-glossy-xs font-medium text-glossy-foreground transition-[filter] hover:brightness-105 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus motion-reduce:transition-none"
            href="mailto:olivia@example.com"
          >
            Reply to Olivia
          </a>
        </MessageFooter>
      </MessageContent>
    </Message>
  );
}
