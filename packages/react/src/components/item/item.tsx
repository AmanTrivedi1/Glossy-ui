import { Slot } from "@radix-ui/react-slot";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
} from "react";

export type ItemVariant = "default" | "outline" | "muted";
export type ItemSize = "default" | "sm" | "xs";
export type ItemMediaVariant = "default" | "icon" | "avatar" | "image";

export type ItemProps = ComponentPropsWithoutRef<"div"> & {
  asChild?: boolean;
  size?: ItemSize;
  variant?: ItemVariant;
};
export type ItemGroupProps = ComponentPropsWithoutRef<"div">;
export type ItemSeparatorProps = ComponentPropsWithoutRef<"div">;
export type ItemMediaProps = ComponentPropsWithoutRef<"div"> & {
  variant?: ItemMediaVariant;
};
export type ItemContentProps = ComponentPropsWithoutRef<"div">;
export type ItemTitleProps = ComponentPropsWithoutRef<"p">;
export type ItemDescriptionProps = ComponentPropsWithoutRef<"p">;
export type ItemActionsProps = ComponentPropsWithoutRef<"div">;
export type ItemHeaderProps = ComponentPropsWithoutRef<"div">;
export type ItemFooterProps = ComponentPropsWithoutRef<"div">;

const variantClasses: Record<ItemVariant, string> = {
  default: "bg-transparent",
  outline: "border border-glossy-border bg-transparent",
  muted: "bg-glossy-surface-raised/60",
};

const sizeClasses: Record<ItemSize, string> = {
  default: "gap-glossy-4 rounded-glossy-lg p-glossy-4",
  sm: "gap-glossy-3 rounded-glossy-md p-glossy-3",
  xs: "gap-glossy-2 rounded-glossy-sm p-glossy-2",
};

const mediaVariantClasses: Record<ItemMediaVariant, string> = {
  default: "size-10",
  icon:
    "size-9 rounded-glossy-md bg-glossy-surface-raised text-glossy-foreground/70",
  avatar:
    "size-10 overflow-hidden rounded-glossy-full [&>img]:rounded-glossy-full",
  image:
    "aspect-[4/3] w-24 overflow-hidden rounded-glossy-md [&>img]:size-full [&>img]:object-cover",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export const Item = forwardRef<HTMLDivElement, ItemProps>(function Item(
  {
    asChild = false,
    className,
    size = "default",
    variant = "default",
    ...props
  },
  ref,
) {
  const Component = asChild ? Slot : "div";

  return (
    <Component
      {...props}
      ref={ref}
      className={joinClasses(
        "group/item relative flex w-full min-w-0 flex-wrap items-center text-start text-glossy-foreground",
        sizeClasses[size],
        variantClasses[variant],
        asChild
          ? "cursor-pointer transition-colors hover:bg-glossy-surface-raised/50 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus motion-reduce:transition-none"
          : undefined,
        className,
      )}
      data-size={size}
      data-slot="item"
      data-variant={variant}
    />
  );
});

export const ItemGroup = forwardRef<HTMLDivElement, ItemGroupProps>(
  function ItemGroup({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses("flex w-full flex-col gap-glossy-2", className)}
        data-slot="item-group"
      />
    );
  },
);

export const ItemSeparator = forwardRef<HTMLDivElement, ItemSeparatorProps>(
  function ItemSeparator({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        aria-hidden="true"
        className={joinClasses("h-px w-full shrink-0 bg-glossy-border", className)}
        data-orientation="horizontal"
        data-slot="item-separator"
        role="none"
      />
    );
  },
);

export const ItemMedia = forwardRef<HTMLDivElement, ItemMediaProps>(
  function ItemMedia({ className, variant = "default", ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "relative z-[1] flex shrink-0 items-center justify-center [&_svg]:size-5 [&_svg]:shrink-0 [&>img]:block [&>img]:max-w-full",
          mediaVariantClasses[variant],
          className,
        )}
        data-slot="item-media"
        data-variant={variant}
      />
    );
  },
);

export const ItemContent = forwardRef<HTMLDivElement, ItemContentProps>(
  function ItemContent({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "flex min-w-0 flex-1 flex-col justify-center gap-glossy-1",
          className,
        )}
        data-slot="item-content"
      />
    );
  },
);

export const ItemTitle = forwardRef<HTMLParagraphElement, ItemTitleProps>(
  function ItemTitle({ className, ...props }, ref) {
    return (
      <p
        {...props}
        ref={ref}
        className={joinClasses(
          "m-0 truncate text-glossy-sm font-medium leading-tight",
          className,
        )}
        data-slot="item-title"
      />
    );
  },
);

export const ItemDescription = forwardRef<
  HTMLParagraphElement,
  ItemDescriptionProps
>(function ItemDescription({ className, ...props }, ref) {
  return (
    <p
      {...props}
      ref={ref}
      className={joinClasses(
        "m-0 text-glossy-xs leading-relaxed text-glossy-foreground/70",
        className,
      )}
      data-slot="item-description"
    />
  );
});

export const ItemActions = forwardRef<HTMLDivElement, ItemActionsProps>(
  function ItemActions({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "flex shrink-0 items-center gap-glossy-2",
          className,
        )}
        data-slot="item-actions"
      />
    );
  },
);

export const ItemHeader = forwardRef<HTMLDivElement, ItemHeaderProps>(
  function ItemHeader({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "flex w-full items-center justify-between gap-glossy-3",
          className,
        )}
        data-slot="item-header"
      />
    );
  },
);

export const ItemFooter = forwardRef<HTMLDivElement, ItemFooterProps>(
  function ItemFooter({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "flex w-full items-center justify-between gap-glossy-3",
          className,
        )}
        data-slot="item-footer"
      />
    );
  },
);
