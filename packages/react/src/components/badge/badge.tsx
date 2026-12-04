import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { Slot } from "@radix-ui/react-slot";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "ghost"
  | "link";

export type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  asChild?: boolean;
  variant?: BadgeVariant;
};

const variantClasses: Record<BadgeVariant, string> = {
  default:
    "border-glossy-primary/20 bg-glossy-primary/10 text-glossy-primary",
  secondary:
    "border-glossy-border bg-glossy-surface-raised text-glossy-foreground",
  destructive:
    "border-glossy-danger/25 bg-glossy-danger/10 text-glossy-danger",
  outline: "border-glossy-border bg-transparent text-glossy-foreground",
  ghost:
    "border-transparent bg-glossy-foreground/5 text-glossy-foreground hover:bg-glossy-foreground/10",
  link: "border-transparent bg-transparent px-0 text-glossy-primary underline-offset-4 hover:underline",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { asChild = false, className, variant = "default", ...props },
  ref,
) {
  const Component = asChild ? Slot : "span";

  return (
    <Component
      {...props}
      ref={ref}
      className={joinClasses(
        "inline-flex  max-w-full items-center justify-center gap-glossy-1 whitespace-nowrap rounded-glossy-full border p-glossy-1 text-glossy-xs font-medium leading-none transition-colors focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus motion-reduce:transition-none [&>svg]:pointer-events-none [&>svg]:size-3 [&>svg]:shrink-0",
        variantClasses[variant],
        className,
      )}
      data-slot="badge"
      data-variant={variant}
    />
  );
});
