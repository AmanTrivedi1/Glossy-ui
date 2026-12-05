import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";

export type TextareaProps = ComponentPropsWithoutRef<"textarea">;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ className, ...props }, ref) {
    return (
      <textarea
        {...props}
        ref={ref}
        className={joinClasses(
          "block min-h-24 w-full resize-y rounded-glossy-control border border-glossy-border bg-glossy-surface px-glossy-3 py-glossy-2 text-glossy-sm text-glossy-foreground shadow-glossy-sm placeholder:text-glossy-foreground/50 transition-[border-color,box-shadow] hover:border-glossy-focus/70 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-glossy-border read-only:cursor-text read-only:opacity-75 aria-invalid:border-2 aria-invalid:border-glossy-danger motion-reduce:transition-none",
          className,
        )}
        data-slot="textarea"
      />
    );
  },
);
