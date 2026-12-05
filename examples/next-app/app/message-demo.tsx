import {
  Avatar,
  AvatarFallback,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@glossy-ui/react";

export function MessageDemo() {
  return (
    <section
      aria-labelledby="message-demo-heading"
      className="grid gap-glossy-4"
    >
      <div className="grid gap-glossy-1">
        <h2 className="text-glossy-xl font-semibold" id="message-demo-heading">
          Message
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          Composable conversation rows imported from the public package entry
          point.
        </p>
      </div>
      <MessageGroup aria-label="Support conversation" role="list">
        <Message role="listitem">
          <MessageAvatar>
            <Avatar aria-hidden="true" size="sm">
              <AvatarFallback>GL</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>Glossy Support</MessageHeader>
            <div className="max-w-prose rounded-glossy-xl border border-glossy-border bg-glossy-surface-raised/70 px-glossy-4 py-glossy-3 text-glossy-sm leading-relaxed">
              How can I help with your workspace?
            </div>
            <MessageFooter>
              <time dateTime="2026-12-05T10:00">10:00 AM</time>
            </MessageFooter>
          </MessageContent>
        </Message>
        <Message align="end" role="listitem">
          <MessageAvatar>
            <Avatar aria-hidden="true" size="sm">
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>You</MessageHeader>
            <div className="max-w-prose rounded-glossy-xl border border-glossy-glass-border bg-glossy-primary/10 px-glossy-4 py-glossy-3 text-glossy-sm leading-relaxed">
              I am reviewing the latest release.
            </div>
            <MessageFooter>
              <span>Sent just now</span>
            </MessageFooter>
          </MessageContent>
        </Message>
      </MessageGroup>
    </section>
  );
}
