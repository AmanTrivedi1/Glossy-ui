import {
  Avatar,
  AvatarFallback,
  Message,
  MessageAvatar,
  MessageContent,
  MessageGroup,
  MessageHeader,
} from "@glossy-ui/react";

export function MessageGroupExample() {
  return (
    <MessageGroup aria-label="Conversation from Olivia" role="list">
      <Message role="listitem">
        <MessageAvatar aria-hidden="true" />
        <MessageContent>
          <div className="max-w-prose rounded-glossy-xl border border-glossy-border bg-glossy-surface-raised/70 px-glossy-4 py-glossy-3 text-glossy-sm leading-relaxed">
            I checked the deployment logs.
          </div>
        </MessageContent>
      </Message>
      <Message role="listitem">
        <MessageAvatar aria-hidden="true" />
        <MessageContent>
          <div className="max-w-prose rounded-glossy-xl border border-glossy-border bg-glossy-surface-raised/70 px-glossy-4 py-glossy-3 text-glossy-sm leading-relaxed">
            The package installation failed on the first attempt.
          </div>
        </MessageContent>
      </Message>
      <Message role="listitem">
        <MessageAvatar>
          <Avatar aria-hidden="true" size="sm">
            <AvatarFallback>OL</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Olivia</MessageHeader>
          <div className="max-w-prose rounded-glossy-xl border border-glossy-border bg-glossy-surface-raised/70 px-glossy-4 py-glossy-3 text-glossy-sm leading-relaxed">
            I have the exact error message now.
          </div>
        </MessageContent>
      </Message>
    </MessageGroup>
  );
}
