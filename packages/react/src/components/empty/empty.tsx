import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";

export type EmptyProps = ComponentPropsWithoutRef<"div">;
export type EmptyHeaderProps = ComponentPropsWithoutRef<"div">;
export type EmptyMediaProps = ComponentPropsWithoutRef<"div">;
export type EmptyTitleProps = ComponentPropsWithoutRef<"h3">;
export type EmptyDescriptionProps = ComponentPropsWithoutRef<"p">;
export type EmptyContentProps = ComponentPropsWithoutRef<"div">;
export type EmptyActionsProps = ComponentPropsWithoutRef<"div">;

function joinClasses(...classNames: Array<string | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

export const Empty = forwardRef<HTMLDivElement, EmptyProps>(
  function Empty({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses("glossy-empty", className)}
        data-slot="empty"
      />
    );
  },
);

export const EmptyHeader = forwardRef<HTMLDivElement, EmptyHeaderProps>(
  function EmptyHeader({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses("glossy-empty-header", className)}
        data-slot="empty-header"
      />
    );
  },
);

export const EmptyMedia = forwardRef<HTMLDivElement, EmptyMediaProps>(
  function EmptyMedia({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses("glossy-empty-media", className)}
        data-slot="empty-media"
      />
    );
  },
);

export const EmptyTitle = forwardRef<
  ComponentRef<"h3">,
  EmptyTitleProps
>(function EmptyTitle({ className, ...props }, ref) {
  return (
    <h3
      {...props}
      ref={ref}
      className={joinClasses("glossy-empty-title", className)}
      data-slot="empty-title"
    />
  );
});

export const EmptyDescription = forwardRef<
  ComponentRef<"p">,
  EmptyDescriptionProps
>(function EmptyDescription({ className, ...props }, ref) {
  return (
    <p
      {...props}
      ref={ref}
      className={joinClasses("glossy-empty-description", className)}
      data-slot="empty-description"
    />
  );
});

export const EmptyContent = forwardRef<HTMLDivElement, EmptyContentProps>(
  function EmptyContent({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses("glossy-empty-content", className)}
        data-slot="empty-content"
      />
    );
  },
);

export const EmptyActions = forwardRef<HTMLDivElement, EmptyActionsProps>(
  function EmptyActions({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses("glossy-empty-actions", className)}
        data-slot="empty-actions"
      />
    );
  },
);
