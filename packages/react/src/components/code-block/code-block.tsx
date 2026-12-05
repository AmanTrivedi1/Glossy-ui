"use client";

import * as React from "react";
import { Button } from "../button/index.js";

export type CodeBlockVariant = "default" | "destructive";
export type CodeBlockSize = "default" | "sm";
export type CodeBlockLineVariant =
  | "default"
  | "added"
  | "removed"
  | "highlighted";

export type CodeBlockProps = React.ComponentPropsWithoutRef<"div"> & {
  size?: CodeBlockSize;
  variant?: CodeBlockVariant;
};
export type CodeBlockHeaderProps = React.ComponentPropsWithoutRef<"div">;
export type CodeBlockTitleProps = React.ComponentPropsWithoutRef<"div">;
export type CodeBlockActionsProps = React.ComponentPropsWithoutRef<"div">;
export type CodeBlockFooterProps = React.ComponentPropsWithoutRef<"div">;
export type CodeBlockCopyButtonProps = Omit<
  React.ComponentPropsWithoutRef<typeof Button>,
  "children"
> & {
  value: string;
  onCopy?: () => void;
  onCopyError?: (error: Error) => void;
};
export type CodeBlockContentProps = Omit<
  React.ComponentPropsWithoutRef<"pre">,
  "dir"
> & {
  lineNumbers?: boolean;
  startLine?: number;
  wrap?: boolean;
};
export type CodeBlockLineProps = React.ComponentPropsWithoutRef<"span"> & {
  variant?: CodeBlockLineVariant;
};

const blockVariantClasses: Record<CodeBlockVariant, string> = {
  default: "border-glossy-border bg-glossy-surface text-glossy-foreground",
  destructive:
    "border-glossy-danger/35 bg-glossy-danger/5 text-glossy-foreground",
};

const blockSizeClasses: Record<CodeBlockSize, string> = {
  default: "text-glossy-sm",
  sm: "text-glossy-xs",
};

const lineVariantClasses: Record<CodeBlockLineVariant, string> = {
  default: "",
  added: "bg-glossy-primary/10",
  removed: "bg-glossy-danger/10",
  highlighted: "bg-glossy-primary/10",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  function CodeBlock(
    { children, className, size = "default", variant = "default", ...props },
    ref,
  ) {
    return (
      <div
        {...props}
        ref={ref}
        role={props.role ?? "group"}
        className={joinClasses(
          "group/code-block relative min-w-0 overflow-hidden rounded-glossy-lg border font-mono",
          blockVariantClasses[variant],
          blockSizeClasses[size],
          className,
        )}
        data-size={size}
        data-slot="code-block"
        data-variant={variant}
      >
        {children}
      </div>
    );
  },
);

CodeBlock.displayName = "CodeBlock";

export const CodeBlockHeader = React.forwardRef<
  HTMLDivElement,
  CodeBlockHeaderProps
>(function CodeBlockHeader({ className, ...props }, ref) {
  return (
    <div
      {...props}
      ref={ref}
      className={joinClasses(
        "flex min-w-0 items-center justify-between gap-glossy-3 border-b border-glossy-border bg-glossy-surface-raised/60 px-glossy-3 py-glossy-2",
        className,
      )}
      data-slot="code-block-header"
    />
  );
});

CodeBlockHeader.displayName = "CodeBlockHeader";

export const CodeBlockTitle = React.forwardRef<
  HTMLDivElement,
  CodeBlockTitleProps
>(function CodeBlockTitle({ className, ...props }, ref) {
  return (
    <div
      {...props}
      ref={ref}
      className={joinClasses(
        "min-w-0 truncate font-sans text-glossy-xs font-medium text-glossy-foreground/75",
        className,
      )}
      data-slot="code-block-title"
    />
  );
});

CodeBlockTitle.displayName = "CodeBlockTitle";

export const CodeBlockActions = React.forwardRef<
  HTMLDivElement,
  CodeBlockActionsProps
>(function CodeBlockActions({ className, ...props }, ref) {
  return (
    <div
      {...props}
      ref={ref}
      className={joinClasses(
        "flex shrink-0 items-center gap-glossy-2",
        className,
      )}
      data-slot="code-block-actions"
    />
  );
});

CodeBlockActions.displayName = "CodeBlockActions";

export const CodeBlockCopyButton = React.forwardRef<
  HTMLButtonElement,
  CodeBlockCopyButtonProps
>(function CodeBlockCopyButton(
  { className, onCopy, onCopyError, value, ...props },
  ref,
) {
  const [status, setStatus] = React.useState("");
  const [isCopying, setIsCopying] = React.useState(false);

  const copyValue = async () => {
    setStatus("");
    setIsCopying(true);
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable.");
      }

      await navigator.clipboard.writeText(value);
      setStatus("Copied.");
      onCopy?.();
    } catch (error) {
      const copyError =
        error instanceof Error ? error : new Error("Could not copy the code.");
      setStatus(copyError.message);
      onCopyError?.(copyError);
    } finally {
      setIsCopying(false);
    }
  };

  return (
    <div
      className="flex items-center gap-glossy-2"
      data-slot="code-block-copy-button"
    >
      <span aria-live="polite" className="sr-only" role="status">
        {status}
      </span>
      <Button
        {...props}
        ref={ref}
        aria-label={status === "Copied." ? "Copied" : "Copy code"}
        className={joinClasses("font-sans", className)}
        disabled={isCopying || props.disabled}
        onClick={(event) => {
          props.onClick?.(event);
          if (!event.defaultPrevented) void copyValue();
        }}
        size={props.size ?? "sm"}
        type={props.type ?? "button"}
        variant={props.variant ?? "glass"}
      >
        {status === "Copied." ? "Copied" : "Copy"}
      </Button>
    </div>
  );
});

CodeBlockCopyButton.displayName = "CodeBlockCopyButton";

export const CodeBlockContent = React.forwardRef<
  HTMLPreElement,
  CodeBlockContentProps
>(function CodeBlockContent(
  {
    children,
    className,
    lineNumbers = false,
    startLine = 1,
    tabIndex = 0,
    wrap = false,
    ...props
  },
  ref,
) {
  let content = children;
  if (lineNumbers) {
    const lines =
      typeof children === "string"
        ? children.split("\n")
        : React.Children.toArray(children);
    if (
      typeof children === "string" &&
      lines.length > 1 &&
      lines[lines.length - 1] === ""
    ) {
      lines.pop();
    }

    content = lines.map((line, index) => (
      <span
        className="grid min-w-full grid-cols-[auto_minmax(0,1fr)] gap-glossy-4"
        data-slot="code-block-numbered-line"
        key={index}
      >
        <span
          aria-hidden="true"
          className="select-none text-end text-glossy-foreground/40"
        >
          {startLine + index}
        </span>
        <span className="min-w-0">{line}</span>
      </span>
    ));
  }

  return (
    <pre
      {...props}
      ref={ref}
      className={joinClasses(
        "max-w-full overflow-auto px-glossy-4 py-glossy-3 font-mono leading-relaxed focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-glossy-focus",
        wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre",
        className,
      )}
      data-slot="code-block-content"
      dir="ltr"
      tabIndex={tabIndex}
    >
      <code className="block min-w-full">{content}</code>
    </pre>
  );
});

CodeBlockContent.displayName = "CodeBlockContent";

export const CodeBlockLine = React.forwardRef<
  HTMLSpanElement,
  CodeBlockLineProps
>(function CodeBlockLine(
  { children, className, variant = "default", ...props },
  ref,
) {
  const marker = variant === "added" ? "+" : variant === "removed" ? "−" : "";
  const announcement =
    variant === "added"
      ? "Added line: "
      : variant === "removed"
        ? "Removed line: "
        : "";

  return (
    <span
      {...props}
      ref={ref}
      className={joinClasses(
        "block min-w-full",
        lineVariantClasses[variant],
        className,
      )}
      data-slot="code-block-line"
      data-variant={variant}
    >
      {announcement && <span className="sr-only">{announcement}</span>}
      {marker && (
        <span aria-hidden="true" className="me-2 select-none">
          {marker}
        </span>
      )}
      {children}
    </span>
  );
});

CodeBlockLine.displayName = "CodeBlockLine";

export const CodeBlockFooter = React.forwardRef<
  HTMLDivElement,
  CodeBlockFooterProps
>(function CodeBlockFooter({ className, ...props }, ref) {
  return (
    <div
      {...props}
      ref={ref}
      className={joinClasses(
        "flex items-center gap-glossy-2 border-t border-glossy-border px-glossy-3 py-glossy-2",
        className,
      )}
      data-slot="code-block-footer"
    />
  );
});

CodeBlockFooter.displayName = "CodeBlockFooter";
