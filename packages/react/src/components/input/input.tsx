import { forwardRef, type ComponentPropsWithoutRef } from "react";

export type InputVariant = "default" | "glass";
export type InputSize = "sm" | "md" | "lg";

export type InputProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "size"
> & {
  size?: InputSize | number;
  variant?: InputVariant;
};

const variantClasses: Record<InputVariant, string> = {
  default: "border-glossy-border bg-glossy-surface shadow-glossy-sm",
  glass: "glossy-glass border-glossy-glass-border",
};

const sizeClasses: Record<InputSize, string> = {
  sm: "min-h-8 px-glossy-3 py-glossy-1 text-glossy-xs",
  md: "min-h-glossy-control px-glossy-3 py-glossy-2 text-glossy-sm",
  lg: "min-h-12 px-glossy-4 py-glossy-3 text-glossy-base",
};

const nativeControlTypes = new Set([
  "button",
  "checkbox",
  "color",
  "hidden",
  "image",
  "radio",
  "range",
  "reset",
  "submit",
]);

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    className,
    size = "md",
    type = "text",
    variant = "default",
    ...props
  },
  ref,
) {
  const nativeSize = typeof size === "number" ? size : undefined;
  const visualSize = typeof size === "number" ? "md" : size;
  const isNativeControl = nativeControlTypes.has(type);
  const isHidden = type === "hidden";

  const classes = isHidden
    ? className
    : isNativeControl
      ? joinClasses(
          "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus disabled:cursor-not-allowed disabled:opacity-50",
          type === "checkbox" || type === "radio"
            ? "accent-glossy-primary"
            : undefined,
          className,
        )
      : joinClasses(
          "block min-w-0 rounded-glossy-control border text-glossy-foreground placeholder:text-glossy-foreground/50 transition-[border-color,box-shadow] hover:border-glossy-focus/70 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-glossy-border read-only:cursor-text read-only:opacity-75 aria-invalid:border-2 aria-invalid:border-glossy-danger file:mr-glossy-3 file:rounded-glossy-full file:border-0 file:bg-glossy-primary file:px-glossy-3 file:py-glossy-1 file:text-glossy-xs file:font-medium file:text-glossy-primary-foreground",
          nativeSize === undefined ? "w-full" : "w-auto",
          variantClasses[variant],
          sizeClasses[visualSize],
          className,
        );

  return (
    <input
      {...props}
      ref={ref}
      className={classes}
      data-size={visualSize}
      data-slot="input"
      data-variant={variant}
      size={nativeSize}
      type={type}
    />
  );
});
