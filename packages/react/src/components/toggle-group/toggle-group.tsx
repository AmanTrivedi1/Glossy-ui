"use client";

import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import {
  createContext,
  forwardRef,
  useContext,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";
import {
  getToggleClassName,
  type ToggleSize,
  type ToggleVariant,
} from "../toggle/toggle.js";

export type ToggleGroupSpacing = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16;
export type ToggleGroupProps = ComponentPropsWithoutRef<
  typeof ToggleGroupPrimitive.Root
> & {
  variant?: ToggleVariant;
  size?: ToggleSize;
  spacing?: ToggleGroupSpacing;
};
export type ToggleGroupItemProps = ComponentPropsWithoutRef<
  typeof ToggleGroupPrimitive.Item
>;

type ToggleGroupStyle = {
  variant: ToggleVariant;
  size: ToggleSize;
};

const ToggleGroupStyleContext = createContext<ToggleGroupStyle>({
  variant: "default",
  size: "md",
});

const spacingClasses: Record<ToggleGroupSpacing, string> = {
  0: "gap-glossy-0",
  1: "gap-glossy-1",
  2: "gap-glossy-2",
  3: "gap-glossy-3",
  4: "gap-glossy-4",
  5: "gap-glossy-5",
  6: "gap-glossy-6",
  8: "gap-glossy-8",
  10: "gap-glossy-10",
  12: "gap-glossy-12",
  16: "gap-glossy-16",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const ToggleGroup = forwardRef<
  ComponentRef<typeof ToggleGroupPrimitive.Root>,
  ToggleGroupProps
>(function ToggleGroup(
  {
    className,
    orientation = "horizontal",
    size = "md",
    spacing = 2,
    variant = "default",
    ...props
  },
  ref,
) {
  return (
    <ToggleGroupStyleContext.Provider value={{ size, variant }}>
      <ToggleGroupPrimitive.Root
        {...props}
        ref={ref}
        className={joinClasses(
          "inline-flex w-fit max-w-full items-center data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
          spacingClasses[spacing],
          className,
        )}
        data-size={size}
        data-slot="toggle-group"
        data-variant={variant}
      />
    </ToggleGroupStyleContext.Provider>
  );
});

export const ToggleGroupItem = forwardRef<
  ComponentRef<typeof ToggleGroupPrimitive.Item>,
  ToggleGroupItemProps
>(function ToggleGroupItem({ className, ...props }, ref) {
  const { size, variant } = useContext(ToggleGroupStyleContext);

  return (
    <ToggleGroupPrimitive.Item
      {...props}
      ref={ref}
      className={getToggleClassName(variant, size, className)}
      data-size={size}
      data-slot="toggle-group-item"
      data-variant={variant}
    />
  );
});

ToggleGroup.displayName = "ToggleGroup";
ToggleGroupItem.displayName = "ToggleGroupItem";
