"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import {
  createContext,
  forwardRef,
  useContext,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";

export type AccordionProps = ComponentPropsWithoutRef<
  typeof AccordionPrimitive.Root
>;
export type AccordionItemProps = ComponentPropsWithoutRef<
  typeof AccordionPrimitive.Item
>;
export type AccordionHeaderProps = ComponentPropsWithoutRef<
  typeof AccordionPrimitive.Header
>;
export type AccordionTriggerProps = ComponentPropsWithoutRef<
  typeof AccordionPrimitive.Trigger
>;
export type AccordionContentProps = ComponentPropsWithoutRef<
  typeof AccordionPrimitive.Content
>;

function joinClasses(...classNames: Array<string | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

const AccordionDirectionContext = createContext<"ltr" | "rtl" | undefined>(
  undefined,
);

export const Accordion = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Root>,
  AccordionProps
>(function Accordion({ className, dir, ...props }, ref) {
  return (
    <AccordionDirectionContext.Provider value={dir}>
      <AccordionPrimitive.Root
        {...props}
        dir={dir}
        ref={ref}
        className={joinClasses("w-full", className)}
        data-slot="accordion"
      />
    </AccordionDirectionContext.Provider>
  );
});

export const AccordionItem = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Item>,
  AccordionItemProps
>(function AccordionItem({ className, ...props }, ref) {
  const inheritedDir = useContext(AccordionDirectionContext);

  return (
    <AccordionPrimitive.Item
      {...props}
      dir={props.dir ?? inheritedDir}
      ref={ref}
      className={joinClasses(
        "border-b border-glossy-border last:border-b-0",
        className,
      )}
      data-slot="accordion-item"
    />
  );
});

export const AccordionHeader = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Header>,
  AccordionHeaderProps
>(function AccordionHeader({ className, ...props }, ref) {
  return (
    <AccordionPrimitive.Header
      {...props}
      ref={ref}
      className={joinClasses("m-0 flex", className)}
      data-slot="accordion-header"
    />
  );
});

export const AccordionTrigger = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(function AccordionTrigger({ className, ...props }, ref) {
  return (
    <AccordionPrimitive.Trigger
      {...props}
      ref={ref}
      className={joinClasses(
        "group flex w-full items-center justify-between gap-glossy-3 rounded-glossy-md py-glossy-4 text-start text-glossy-sm font-medium text-glossy-foreground transition-colors hover:text-glossy-primary focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus disabled:cursor-not-allowed disabled:opacity-50 data-[state=open]:text-glossy-primary after:size-2 after:shrink-0 after:rotate-45 after:border-b after:border-r after:border-current after:transition-transform after:content-[''] data-[state=open]:after:rotate-[225deg] motion-reduce:transition-none motion-reduce:after:transition-none",
        className,
      )}
      data-slot="accordion-trigger"
    />
  );
});

export const AccordionContent = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Content>,
  AccordionContentProps
>(function AccordionContent({ className, ...props }, ref) {
  return (
    <AccordionPrimitive.Content
      {...props}
      ref={ref}
      className={joinClasses(
        "glossy-collapsible-content overflow-hidden pb-glossy-4 text-glossy-sm leading-relaxed text-glossy-foreground/75",
        className,
      )}
      data-slot="accordion-content"
    />
  );
});
