import { forwardRef, type ComponentPropsWithoutRef } from "react";

export type MessageAlign = "start" | "end";
export type MessageProps = ComponentPropsWithoutRef<"div"> & {
  align?: MessageAlign;
};
export type MessageGroupProps = ComponentPropsWithoutRef<"div">;
export type MessageAvatarProps = ComponentPropsWithoutRef<"div">;
export type MessageContentProps = ComponentPropsWithoutRef<"div">;
export type MessageHeaderProps = ComponentPropsWithoutRef<"div">;
export type MessageFooterProps = ComponentPropsWithoutRef<"div">;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Message = forwardRef<HTMLDivElement, MessageProps>(
  function Message({ align = "start", className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "group/message flex w-full min-w-0 items-end gap-glossy-3 data-[align=end]:flex-row-reverse",
          className,
        )}
        data-align={align}
        data-slot="message"
      />
    );
  },
);

export const MessageGroup = forwardRef<HTMLDivElement, MessageGroupProps>(
  function MessageGroup({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses("flex w-full flex-col gap-glossy-4", className)}
        data-slot="message-group"
      />
    );
  },
);

export const MessageAvatar = forwardRef<HTMLDivElement, MessageAvatarProps>(
  function MessageAvatar({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "flex w-10 shrink-0 items-end group-has-[[data-slot=message-footer]]/message:mb-glossy-6",
          className,
        )}
        data-slot="message-avatar"
      />
    );
  },
);

export const MessageContent = forwardRef<HTMLDivElement, MessageContentProps>(
  function MessageContent({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "flex min-w-0 max-w-[85%] flex-1 flex-col items-start gap-glossy-2 group-data-[align=end]/message:items-end",
          className,
        )}
        data-slot="message-content"
      />
    );
  },
);

export const MessageHeader = forwardRef<HTMLDivElement, MessageHeaderProps>(
  function MessageHeader({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "flex w-full items-center gap-glossy-2 self-start text-glossy-xs font-medium text-glossy-foreground/70",
          className,
        )}
        data-slot="message-header"
      />
    );
  },
);

export const MessageFooter = forwardRef<HTMLDivElement, MessageFooterProps>(
  function MessageFooter({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "flex w-full items-center gap-glossy-2 text-glossy-xs text-glossy-foreground/60 group-data-[align=end]/message:justify-end",
          className,
        )}
        data-slot="message-footer"
      />
    );
  },
);
