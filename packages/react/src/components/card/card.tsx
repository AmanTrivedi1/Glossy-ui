import type { ComponentPropsWithoutRef } from "react";

export type CardVariant = "default" | "glass" | "elevated";

export type CardProps = ComponentPropsWithoutRef<"div"> & {
  variant?: CardVariant;
};

export type CardHeaderProps = ComponentPropsWithoutRef<"div">;
export type CardTitleProps = ComponentPropsWithoutRef<"h3">;
export type CardDescriptionProps = ComponentPropsWithoutRef<"p">;
export type CardContentProps = ComponentPropsWithoutRef<"div">;
export type CardFooterProps = ComponentPropsWithoutRef<"div">;

const variantClasses: Record<CardVariant, string> = {
  default: "bg-glossy-surface border-glossy-border shadow-glossy-sm",
  glass: "glossy-glass",
  elevated:
    "bg-glossy-surface-raised border-glossy-border shadow-glossy-raised",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export function Card({
  variant = "default",
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={joinClasses(
        "rounded-glossy-xl border text-glossy-foreground",
        variantClasses[variant],
        className,
      )}
      data-slot="card"
      data-variant={variant}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <div
      className={joinClasses(
        "flex flex-col gap-glossy-2 p-glossy-6 pb-0",
        className,
      )}
      data-slot="card-header"
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <h3
      className={joinClasses(
        "text-glossy-xl font-semibold leading-tight tracking-tight",
        className,
      )}
      data-slot="card-title"
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: CardDescriptionProps) {
  return (
    <p
      className={joinClasses(
        "text-glossy-sm text-glossy-foreground/80",
        className,
      )}
      data-slot="card-description"
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: CardContentProps) {
  return (
    <div
      className={joinClasses("p-glossy-6", className)}
      data-slot="card-content"
      {...props}
    />
  );
}

export function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      className={joinClasses(
        "flex items-center gap-glossy-3 p-glossy-6 pt-0",
        className,
      )}
      data-slot="card-footer"
      {...props}
    />
  );
}
