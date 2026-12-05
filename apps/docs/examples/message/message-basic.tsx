import {
  Message,
  MessageContent,
  MessageFooter,
  MessageGroup,
} from "@glossy-ui/react";

export function MessageBasic() {
  return (
    <MessageGroup aria-label="Support conversation" role="list">
      <Message align="start" role="listitem">
        <MessageContent>
          <div className="max-w-prose rounded-glossy-xl border border-glossy-border bg-glossy-surface-raised/70 px-glossy-4 py-glossy-3 text-glossy-sm leading-relaxed shadow-glossy-sm">
            Hi there. How can I help you today?
          </div>
          <MessageFooter>
            <time dateTime="2026-12-05T09:41">9:41 AM</time>
          </MessageFooter>
        </MessageContent>
      </Message>
      <Message align="end" role="listitem">
        <MessageContent>
          <div className="max-w-prose rounded-glossy-xl border border-glossy-glass-border bg-glossy-primary/10 px-glossy-4 py-glossy-3 text-glossy-sm leading-relaxed">
            I have a question about my workspace.
          </div>
          <MessageFooter>
            <time dateTime="2026-12-05T09:42">9:42 AM</time>
          </MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  );
}
