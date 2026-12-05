import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";

export type ButtonVariant = "default" | "glass";
export type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantClasses: Record<ButtonVariant, string> = {
  default:
    "border border-glossy-border bg-glossy-primary text-glossy-primary-foreground shadow-glossy-sm",
  glass: "glossy-glass text-glossy-foreground",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-8 px-glossy-3 py-glossy-2 text-glossy-xs",
  md: "min-h-glossy-control px-glossy-4 py-glossy-2 text-glossy-sm",
  lg: "min-h-12 px-glossy-6 py-glossy-3 text-glossy-base",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = "default", size = "md", className, ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        className={joinClasses(
          "inline-flex cursor-pointer select-none items-center justify-center gap-glossy-2 whitespace-nowrap rounded-glossy-full font-medium transition-[filter] hover:brightness-105 active:brightness-95 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50",
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
        data-slot="button"
        data-variant={variant}
        data-size={size}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
