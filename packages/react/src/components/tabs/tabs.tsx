"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";

export type TabsProps = ComponentPropsWithoutRef<typeof TabsPrimitive.Root>;
export type TabsListVariant = "default" | "line";
export type TabsListProps = ComponentPropsWithoutRef<
  typeof TabsPrimitive.List
> & {
  variant?: TabsListVariant;
};
export type TabsTriggerProps = ComponentPropsWithoutRef<
  typeof TabsPrimitive.Trigger
>;
export type TabsContentProps = ComponentPropsWithoutRef<
  typeof TabsPrimitive.Content
>;

const TabsListVariantContext = createContext<TabsListVariant>("default");

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

const listVariantClasses: Record<TabsListVariant, string> = {
  default:
    "inline-flex h-10 w-fit items-center justify-center rounded-glossy-lg bg-glossy-surface-raised p-glossy-1 text-glossy-foreground data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-40 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
  line:
    "inline-flex h-10 w-fit items-center gap-glossy-4 border-b border-glossy-border text-glossy-foreground data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-fit data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-e",
};

const triggerVariantClasses: Record<TabsListVariant, string> = {
  default:
    "rounded-glossy-md data-[state=active]:bg-glossy-background data-[state=active]:shadow-glossy-sm",
  line:
    "rounded-none border-b-2 border-transparent bg-transparent px-glossy-1 data-[state=active]:border-glossy-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-e-2",
};

export const Tabs = forwardRef<
  ComponentRef<typeof TabsPrimitive.Root>,
  TabsProps
>(function Tabs({ className, onValueChange, ...props }, ref) {
  const pendingValueChange = useRef<string | undefined>(undefined);
  const handleValueChange = useCallback(
    (value: string) => {
      if (pendingValueChange.current === value) {
        return;
      }

      pendingValueChange.current = value;
      queueMicrotask(() => {
        if (pendingValueChange.current === value) {
          pendingValueChange.current = undefined;
        }
      });
      onValueChange?.(value);
    },
    [onValueChange],
  );

  return (
    <TabsPrimitive.Root
      {...props}
      ref={ref}
      className={joinClasses(
        "group/tabs flex flex-col gap-glossy-3 data-[orientation=vertical]:flex-row",
        className,
      )}
      data-slot="tabs"
      onValueChange={handleValueChange}
    />
  );
});

export const TabsList = forwardRef<
  ComponentRef<typeof TabsPrimitive.List>,
  TabsListProps
>(function TabsList(
  { className, variant = "default", ...props },
  ref,
) {
  return (
    <TabsListVariantContext.Provider value={variant}>
      <TabsPrimitive.List
        {...props}
        ref={ref}
        className={joinClasses(
          "group/tabs-list",
          listVariantClasses[variant],
          className,
        )}
        data-slot="tabs-list"
        data-variant={variant}
      />
    </TabsListVariantContext.Provider>
  );
});

export const TabsTrigger = forwardRef<
  ComponentRef<typeof TabsPrimitive.Trigger>,
  TabsTriggerProps
>(function TabsTrigger({ className, ...props }, ref) {
  const variant = useContext(TabsListVariantContext);

  return (
    <TabsPrimitive.Trigger
      {...props}
      ref={ref}
      className={joinClasses(
        "inline-flex min-h-8 flex-1 items-center justify-center gap-glossy-2 whitespace-nowrap px-glossy-3 py-glossy-1 text-glossy-sm font-medium text-glossy-foreground/70 transition-colors hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus disabled:cursor-not-allowed disabled:opacity-50 data-[state=active]:text-glossy-foreground data-[orientation=vertical]:justify-start motion-reduce:transition-none",
        triggerVariantClasses[variant],
        className,
      )}
      data-slot="tabs-trigger"
    />
  );
});

export const TabsContent = forwardRef<
  ComponentRef<typeof TabsPrimitive.Content>,
  TabsContentProps
>(function TabsContent({ className, ...props }, ref) {
  return (
    <TabsPrimitive.Content
      {...props}
      ref={ref}
      className={joinClasses(
        "min-w-0 text-glossy-sm text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus",
        className,
      )}
      data-slot="tabs-content"
    />
  );
});
