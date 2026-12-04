import type { ComponentPropsWithoutRef } from "react";

export type AlertVariant = "default" | "destructive";

export type AlertProps = ComponentPropsWithoutRef<"div"> & {
  variant?: AlertVariant;
};
export type AlertTitleProps = ComponentPropsWithoutRef<"h3">;
export type AlertDescriptionProps = ComponentPropsWithoutRef<"div">;
export type AlertActionProps = ComponentPropsWithoutRef<"div">;

const variantClasses: Record<AlertVariant, string> = {
  default: "border-glossy-border bg-glossy-surface text-glossy-foreground",
  destructive:
    "border-glossy-danger/35 bg-glossy-danger/5 text-glossy-danger",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export function Alert({
  variant = "default",
  className,
  role = "alert",
  ...props
}: AlertProps) {
  return (
    <div
      className={joinClasses(
        "relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-glossy-3 gap-y-glossy-1 rounded-glossy-lg border p-glossy-4 text-glossy-sm",
        variantClasses[variant],
        className,
      )}
      data-slot="alert"
      data-variant={variant}
      role={role}
      {...props}
    />
  );
}

export function AlertTitle({ className, ...props }: AlertTitleProps) {
  return (
    <h3
      className={joinClasses(
        "col-start-1 row-start-1 flex min-w-0 items-center gap-glossy-2 font-semibold leading-tight [&>svg]:size-4 [&>svg]:shrink-0",
        className,
      )}
      data-slot="alert-title"
      {...props}
    />
  );
}

export function AlertDescription({
  className,
  ...props
}: AlertDescriptionProps) {
  return (
    <div
      className={joinClasses(
        "col-start-1 row-start-2 text-current/80 [&_p]:leading-relaxed",
        className,
      )}
      data-slot="alert-description"
      {...props}
    />
  );
}

export function AlertAction({ className, ...props }: AlertActionProps) {
  return (
    <div
      className={joinClasses(
        "col-start-2 row-start-1 row-span-2 justify-self-end",
        className,
      )}
      data-slot="alert-action"
      {...props}
    />
  );
}
