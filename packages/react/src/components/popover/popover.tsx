"use client";

import * as PopoverPrimitive from "@radix-ui/react-popover";
import { DirectionProvider } from "@radix-ui/react-direction";
import {
  createContext,
  forwardRef,
  useContext,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";

export type PopoverDirection = "ltr" | "rtl";
export type PopoverProps = Omit<
  ComponentPropsWithoutRef<typeof PopoverPrimitive.Root>,
  "modal"
> & {
  modal?: boolean;
  dir?: PopoverDirection;
};
export type PopoverTriggerProps = ComponentPropsWithoutRef<
  typeof PopoverPrimitive.Trigger
>;
export type PopoverAnchorProps = ComponentPropsWithoutRef<
  typeof PopoverPrimitive.Anchor
>;
export type PopoverContentProps = ComponentPropsWithoutRef<
  typeof PopoverPrimitive.Content
>;
export type PopoverCloseProps = ComponentPropsWithoutRef<
  typeof PopoverPrimitive.Close
>;

function joinClasses(...classNames: Array<string | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

const PopoverModalContext = createContext(false);
const PopoverDirectionContext = createContext<PopoverDirection | undefined>(
  undefined,
);

export function Popover({ dir: localDir, modal = false, ...props }: PopoverProps) {
  const inheritedDir = useContext(PopoverDirectionContext);
  const dir = localDir ?? inheritedDir;
  const root = (
    <PopoverDirectionContext.Provider value={dir}>
      <PopoverModalContext.Provider value={modal}>
        <PopoverPrimitive.Root modal={modal} {...props} />
      </PopoverModalContext.Provider>
    </PopoverDirectionContext.Provider>
  );
  return dir ? (
    <DirectionProvider dir={dir}>{root}</DirectionProvider>
  ) : (
    root
  );
}

export const PopoverTrigger = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Trigger>,
  PopoverTriggerProps
>(function PopoverTrigger({ className, ...props }, ref) {
  const dir = useContext(PopoverDirectionContext);

  return (
    <PopoverPrimitive.Trigger
      {...props}
      ref={ref}
      dir={props.dir ?? dir}
      className={joinClasses(
        "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus",
        className,
      )}
      data-slot="popover-trigger"
    />
  );
});

export const PopoverAnchor = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Anchor>,
  PopoverAnchorProps
>(function PopoverAnchor({ className, ...props }, ref) {
  const dir = useContext(PopoverDirectionContext);

  return (
    <PopoverPrimitive.Anchor
      {...props}
      ref={ref}
      className={className}
      data-slot="popover-anchor"
      dir={props.dir ?? dir}
    />
  );
});

export const PopoverContent = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Content>,
  PopoverContentProps
>(function PopoverContent(
  {
    align = "center",
    className,
    collisionPadding = 8,
    side = "bottom",
    sideOffset = 8,
    ...props
  },
  ref,
) {
  const modal = useContext(PopoverModalContext);
  const dir = useContext(PopoverDirectionContext);

  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        {...props}
        ref={ref}
        aria-modal={props["aria-modal"] ?? (modal ? "true" : undefined)}
        dir={props.dir ?? dir}
        align={align}
        className={joinClasses(
          "glossy-glass glossy-popover-content z-[120] min-w-48 max-w-[calc(100vw-2rem)] rounded-glossy-lg border border-glossy-glass-border bg-glossy-surface/95 p-glossy-4 text-glossy-foreground shadow-glossy-raised outline-none backdrop-blur-glossy-glass",
          className,
        )}
        collisionPadding={collisionPadding}
        data-slot="popover-content"
        side={side}
        sideOffset={sideOffset}
      />
    </PopoverPrimitive.Portal>
  );
});

export const PopoverClose = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Close>,
  PopoverCloseProps
>(function PopoverClose({ className, ...props }, ref) {
  const dir = useContext(PopoverDirectionContext);

  return (
    <PopoverPrimitive.Close
      {...props}
      ref={ref}
      dir={props.dir ?? dir}
      className={joinClasses(
        "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus",
        className,
      )}
      data-slot="popover-close"
    />
  );
});
