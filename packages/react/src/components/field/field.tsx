import type {
  ComponentPropsWithoutRef,
  ReactNode,
} from "react";
import { Separator } from "../separator/index.js";

export type FieldOrientation = "vertical" | "horizontal" | "responsive";
export type FieldLegendVariant = "legend" | "label";

export type FieldProps = ComponentPropsWithoutRef<"div"> & {
  orientation?: FieldOrientation;
};

export type FieldLegendProps = ComponentPropsWithoutRef<"legend"> & {
  variant?: FieldLegendVariant;
};

export type FieldErrorItem =
  | string
  | {
      message?: string;
    }
  | null
  | undefined;

export type FieldErrorProps = ComponentPropsWithoutRef<"div"> & {
  errors?: readonly FieldErrorItem[];
};

const orientationClasses: Record<FieldOrientation, string> = {
  vertical: "grid-cols-1 items-stretch",
  horizontal:
    "grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-center [&>[data-slot=field-content]]:items-start",
  responsive:
    "grid-cols-1 @md/field-group:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @md/field-group:items-center @md/field-group:[&>[data-slot=field-content]]:items-start",
};

const legendClasses: Record<FieldLegendVariant, string> = {
  legend: "text-glossy-lg font-semibold",
  label: "text-glossy-sm font-medium",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

function getErrorMessages(errors: readonly FieldErrorItem[]): string[] {
  const messages = errors.flatMap((error) => {
    const message = typeof error === "string" ? error : error?.message;
    return message ? [message] : [];
  });

  return [...new Set(messages)];
}

export function Field({
  className,
  orientation = "vertical",
  ...props
}: FieldProps) {
  return (
    <div
      {...props}
      className={joinClasses(
        "group/field grid min-w-0 w-full gap-glossy-2",
        orientationClasses[orientation],
        "data-[invalid=true]:[&_[data-slot=field-label]]:text-glossy-danger data-[disabled=true]:[&_[data-slot=field-label]]:opacity-60 data-[disabled=true]:[&_[data-slot=field-description]]:opacity-60",
        className,
      )}
      data-orientation={orientation}
      data-slot="field"
      role="group"
    />
  );
}

export function FieldLabel({
  className,
  ...props
}: ComponentPropsWithoutRef<"label">) {
  return (
    <label
      {...props}
      className={joinClasses(
        "group-data-[invalid=true]/field:text-glossy-danger text-glossy-sm font-medium",
        className,
      )}
      data-slot="field-label"
    />
  );
}

export function FieldTitle({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      {...props}
      className={joinClasses(
        "group-data-[invalid=true]/field:text-glossy-danger text-glossy-sm font-medium",
        className,
      )}
      data-slot="field-title"
    />
  );
}

export function FieldDescription({
  className,
  ...props
}: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      {...props}
      className={joinClasses(
        "text-glossy-xs leading-relaxed text-glossy-foreground/70",
        className,
      )}
      data-slot="field-description"
    />
  );
}

export function FieldError({
  children,
  className,
  errors,
  ...props
}: FieldErrorProps) {
  const hasChildren =
    children !== undefined &&
    children !== null &&
    children !== false &&
    children !== true &&
    children !== "";
  const messages = errors ? getErrorMessages(errors) : [];

  if (!hasChildren && messages.length === 0) {
    return null;
  }

  return (
    <div
      {...props}
      className={joinClasses(
        "text-glossy-xs leading-relaxed text-glossy-danger",
        className,
      )}
      data-slot="field-error"
      role="alert"
    >
      {hasChildren ? (
        children
      ) : (
        messages.length === 1 ? (
          messages[0]
        ) : (
          <ul className="list-inside list-disc space-y-glossy-1">
            {messages.map((message, index) => (
              <li key={`${message}-${index}`}>{message}</li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}

export function FieldContent({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      {...props}
      className={joinClasses(
        "flex min-w-0 flex-1 flex-col gap-glossy-1",
        className,
      )}
      data-slot="field-content"
    />
  );
}

export function FieldGroup({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      {...props}
      className={joinClasses(
        "@container/field-group flex min-w-0 w-full flex-col gap-glossy-6",
        className,
      )}
      data-slot="field-group"
    />
  );
}

export function FieldSet({
  className,
  ...props
}: ComponentPropsWithoutRef<"fieldset">) {
  return (
    <fieldset
      {...props}
      className={joinClasses("flex min-w-0 flex-col gap-glossy-4", className)}
      data-slot="field-set"
    />
  );
}

export function FieldLegend({
  className,
  variant = "legend",
  ...props
}: FieldLegendProps) {
  return (
    <legend
      {...props}
      className={joinClasses(
        "text-glossy-foreground",
        legendClasses[variant],
        className,
      )}
      data-slot="field-legend"
      data-variant={variant}
    />
  );
}

export function FieldSeparator({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"div"> & { children?: ReactNode }) {
  return (
    <div
      {...props}
      className={joinClasses(
        "relative flex min-h-5 items-center justify-center",
        className,
      )}
      data-slot="field-separator"
    >
      <Separator className="absolute inset-x-0 top-1/2" />
      {children ? (
        <span className="relative mx-auto w-fit bg-glossy-background px-glossy-3 text-glossy-xs text-glossy-foreground/65">
          {children}
        </span>
      ) : null}
    </div>
  );
}
