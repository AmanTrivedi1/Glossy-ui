import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { Button, type ButtonProps } from "../button/index.js";
import { Input, type InputProps } from "../input/index.js";

export type InputGroupSize = "sm" | "md" | "lg";
export type InputGroupAddonPosition =
  | "inline-start"
  | "inline-end"
  | "block-start"
  | "block-end";

export type InputGroupProps = ComponentPropsWithoutRef<"div"> & {
  size?: InputGroupSize;
};

export type InputGroupAddonProps = ComponentPropsWithoutRef<"div"> & {
  position?: InputGroupAddonPosition;
};

export type InputGroupInputProps = Omit<InputProps, "variant">;
export type InputGroupTextareaProps = ComponentPropsWithoutRef<"textarea">;
export type InputGroupButtonProps = ButtonProps;
export type InputGroupTextProps = ComponentPropsWithoutRef<"span">;

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const InputGroup = forwardRef<HTMLDivElement, InputGroupProps>(
  function InputGroup({ className, size = "md", ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses("glossy-input-group", className)}
        data-size={size}
        data-slot="input-group"
        role={props.role ?? "group"}
      />
    );
  },
);

export const InputGroupAddon = forwardRef<
  HTMLDivElement,
  InputGroupAddonProps
>(function InputGroupAddon(
  { className, position = "inline-start", ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={joinClasses("glossy-input-group-addon pl-glossy-2", className)}
      data-position={position}
      data-slot="input-group-addon"
    />
  );
});

export const InputGroupInput = forwardRef<
  HTMLInputElement,
  InputGroupInputProps
>(function InputGroupInput({ className, ...props }, ref) {
  return (
    <Input
      {...props}
      ref={ref}
      className={joinClasses("glossy-input-group-input", className)}
      data-group-slot="input"
    />
  );
});

export const InputGroupTextarea = forwardRef<
  HTMLTextAreaElement,
  InputGroupTextareaProps
>(function InputGroupTextarea({ className, ...props }, ref) {
  return (
    <textarea
      {...props}
      ref={ref}
      className={joinClasses("glossy-input-group-textarea", className)}
      data-slot="input-group-textarea"
    />
  );
});

export function InputGroupButton({
  className,
  size = "sm",
  variant = "glass",
  ...props
}: InputGroupButtonProps) {
  return (
    <Button
      {...props}
      className={joinClasses("glossy-input-group-button", className)}
      size={size}
      variant={variant}
    />
  );
}

export const InputGroupText = forwardRef<
  HTMLSpanElement,
  InputGroupTextProps
>(function InputGroupText({ className, ...props }, ref) {
  return (
    <span
      {...props}
      ref={ref}
      className={joinClasses("glossy-input-group-text", className)}
      data-slot="input-group-text"
    />
  );
});
