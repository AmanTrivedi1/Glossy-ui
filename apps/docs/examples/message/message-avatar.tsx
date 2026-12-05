import {
  Avatar,
  AvatarFallback,
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@glossy-ui/react";

export function MessageAvatars() {
  return (
    <div className="grid gap-glossy-5">
      <Message align="start">
        <MessageAvatar>
          <Avatar aria-hidden="true" size="sm">
            <AvatarFallback>OL</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Olivia</MessageHeader>
          <div className="max-w-prose rounded-glossy-xl border border-glossy-border bg-glossy-surface-raised/70 px-glossy-4 py-glossy-3 text-glossy-sm leading-relaxed">
            The release is ready for review.
          </div>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageAvatar>
          <Avatar aria-hidden="true" size="sm">
            <AvatarFallback>ME</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>You</MessageHeader>
          <div className="max-w-prose rounded-glossy-xl border border-glossy-glass-border bg-glossy-primary/10 px-glossy-4 py-glossy-3 text-glossy-sm leading-relaxed">
            I will take a look now.
          </div>
        </MessageContent>
      </Message>
    </div>
  );
}
