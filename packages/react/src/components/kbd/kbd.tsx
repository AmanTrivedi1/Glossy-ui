import {
  forwardRef,
  type ComponentPropsWithoutRef,
} from "react";

export type KbdProps = ComponentPropsWithoutRef<"kbd">;
export type KbdGroupProps = ComponentPropsWithoutRef<"span">;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Kbd = forwardRef<HTMLElement, KbdProps>(function Kbd(
  { className, ...props },
  ref,
) {
  return (
    <kbd
      {...props}
      ref={ref}
      className={joinClasses(
        "inline-flex min-h-7 min-w-7 select-none items-center justify-center rounded-glossy-sm border border-glossy-border bg-glossy-surface-raised/70 px-glossy-2 py-glossy-1 font-mono text-glossy-xs font-medium leading-none text-glossy-foreground shadow-glossy-sm",
        className,
      )}
      data-slot="kbd"
    />
  );
});

export const KbdGroup = forwardRef<HTMLSpanElement, KbdGroupProps>(
  function KbdGroup({ className, ...props }, ref) {
    return (
      <span
        {...props}
        ref={ref}
        className={joinClasses("inline-flex flex-wrap items-center gap-glossy-2", className)}
        data-slot="kbd-group"
      />
    );
  },
);
