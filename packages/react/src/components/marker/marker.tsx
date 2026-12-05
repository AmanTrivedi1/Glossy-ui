import { Slot } from "@radix-ui/react-slot";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
} from "react";

export type MarkerVariant = "default" | "border" | "separator";

export type MarkerProps = ComponentPropsWithoutRef<"div"> & {
  asChild?: boolean;
  variant?: MarkerVariant;
};
export type MarkerIconProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "aria-hidden"
>;
export type MarkerContentProps = ComponentPropsWithoutRef<"span">;

const variantClasses: Record<MarkerVariant, string> = {
  default:
    "inline-flex max-w-full items-center gap-glossy-2 text-glossy-xs leading-relaxed text-glossy-foreground/75",
  border:
    "flex w-full items-center gap-glossy-2 border-b border-glossy-border py-glossy-2 text-glossy-xs leading-relaxed text-glossy-foreground/75",
  separator:
    "flex w-full items-center justify-center gap-glossy-3 text-glossy-xs leading-relaxed text-glossy-foreground/65 before:h-px before:flex-1 before:bg-glossy-border before:content-[''] after:h-px after:flex-1 after:bg-glossy-border after:content-['']",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Marker = forwardRef<HTMLDivElement, MarkerProps>(
  function Marker(
    { asChild = false, className, variant = "default", ...props },
    ref,
  ) {
    const Component = asChild ? Slot : "div";

    return (
      <Component
        {...props}
        ref={ref}
        className={joinClasses(
          "group/marker",
          variantClasses[variant],
          asChild
            ? "cursor-pointer rounded-glossy-sm transition-colors hover:text-glossy-primary focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus motion-reduce:transition-none"
            : undefined,
          className,
        )}
        data-slot="marker"
        data-variant={variant}
      />
    );
  },
);

export const MarkerIcon = forwardRef<HTMLSpanElement, MarkerIconProps>(
  function MarkerIcon({ className, ...props }, ref) {
    return (
      <span
        {...props}
        ref={ref}
        aria-hidden="true"
        className={joinClasses(
          "inline-flex shrink-0 items-center justify-center text-glossy-foreground/65 [&_svg]:size-4 [&_svg]:shrink-0",
          className,
        )}
        data-slot="marker-icon"
      />
    );
  },
);

export const MarkerContent = forwardRef<
  HTMLSpanElement,
  MarkerContentProps
>(function MarkerContent({ className, ...props }, ref) {
  return (
    <span
      {...props}
      ref={ref}
      className={joinClasses("min-w-0", className)}
      data-slot="marker-content"
    />
  );
});
