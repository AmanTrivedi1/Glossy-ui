"use client";

import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import {
  createContext,
  forwardRef,
  useContext,
  useId,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";

export type HoverCardProps = ComponentPropsWithoutRef<
  typeof HoverCardPrimitive.Root
>;
export type HoverCardTriggerProps = ComponentPropsWithoutRef<
  typeof HoverCardPrimitive.Trigger
>;
export type HoverCardContentProps = ComponentPropsWithoutRef<
  typeof HoverCardPrimitive.Content
>;

function joinClasses(...classNames: Array<string | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

const HoverCardContentIdContext = createContext<string | undefined>(undefined);

export function HoverCard({
  children,
  closeDelay = 300,
  openDelay = 700,
  ...props
}: HoverCardProps) {
  const contentId = useId();

  return (
    <HoverCardContentIdContext.Provider value={contentId}>
      <HoverCardPrimitive.Root
        {...props}
        closeDelay={closeDelay}
        openDelay={openDelay}
      >
        {children}
      </HoverCardPrimitive.Root>
    </HoverCardContentIdContext.Provider>
  );
}

export const HoverCardTrigger = forwardRef<
  ComponentRef<typeof HoverCardPrimitive.Trigger>,
  HoverCardTriggerProps
>(function HoverCardTrigger({ className, onTouchStart, ...props }, ref) {
  const contentId = useContext(HoverCardContentIdContext);

  return (
    <HoverCardPrimitive.Trigger
      {...props}
      ref={ref}
      aria-describedby={props["aria-describedby"] ?? contentId}
      className={joinClasses(
        "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus",
        className,
      )}
      data-slot="hover-card-trigger"
      onTouchStart={(event) => {
        onTouchStart?.(event);
        if (!event.defaultPrevented) event.currentTarget.focus();
      }}
    />
  );
});

export const HoverCardContent = forwardRef<
  ComponentRef<typeof HoverCardPrimitive.Content>,
  HoverCardContentProps
>(function HoverCardContent(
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
  const contentId = useContext(HoverCardContentIdContext);

  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        {...props}
        ref={ref}
        id={props.id ?? contentId}
        role={props.role ?? "tooltip"}
        align={align}
        className={joinClasses(
          "glossy-glass glossy-hover-card-content z-[125] min-w-48 max-w-[calc(100vw-2rem)] rounded-glossy-lg border border-glossy-glass-border bg-glossy-surface/95 p-glossy-4 text-glossy-foreground shadow-glossy-raised outline-none backdrop-blur-glossy-glass",
          className,
        )}
        collisionPadding={collisionPadding}
        data-slot="hover-card-content"
        side={side}
        sideOffset={sideOffset}
      />
    </HoverCardPrimitive.Portal>
  );
});
