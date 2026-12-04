"use client";

import {
  forwardRef,
  type ChangeEvent,
  type ChangeEventHandler,
  type ComponentPropsWithoutRef,
} from "react";

export type SwitchSize = "sm" | "md";

export type SwitchProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "aria-checked" | "className" | "dir" | "onChange" | "role" | "size" | "type"
> & {
  className?: string;
  dir?: "ltr" | "rtl";
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onCheckedChange?: (checked: boolean) => void;
  size?: SwitchSize;
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  function Switch(
    {
      className,
      dir,
      onChange,
      onCheckedChange,
      size = "md",
      ...props
    },
    ref,
  ) {
    function handleChange(event: ChangeEvent<HTMLInputElement>) {
      const checked = event.currentTarget.checked;
      onChange?.(event);
      onCheckedChange?.(checked);
    }

    return (
      <span
        className={joinClasses("glossy-switch", className)}
        data-size={size}
        data-slot="switch-root"
        dir={dir}
      >
        <input
          {...props}
          className="glossy-switch-input"
          data-slot="switch"
          dir={dir}
          onChange={handleChange}
          ref={ref}
          role="switch"
          type="checkbox"
        />
        <span
          aria-hidden="true"
          className="glossy-switch-track"
          data-size={size}
          data-slot="switch-track"
        >
          <span className="glossy-switch-thumb" />
        </span>
      </span>
    );
  },
);
