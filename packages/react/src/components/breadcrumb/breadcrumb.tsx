import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { Slot } from "@radix-ui/react-slot";

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

export type BreadcrumbProps = ComponentPropsWithoutRef<"nav">;
export type BreadcrumbListProps = ComponentPropsWithoutRef<"ol">;
export type BreadcrumbItemProps = ComponentPropsWithoutRef<"li">;
export type BreadcrumbLinkProps = ComponentPropsWithoutRef<"a"> & {
  asChild?: boolean;
};
export type BreadcrumbPageProps = ComponentPropsWithoutRef<"span">;
export type BreadcrumbSeparatorProps = ComponentPropsWithoutRef<"li">;
export type BreadcrumbEllipsisProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
>;

export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
  function Breadcrumb(
    { "aria-label": ariaLabel = "breadcrumb", className, ...props },
    ref,
  ) {
    return (
      <nav
        {...props}
        ref={ref}
        aria-label={ariaLabel}
        className={className}
        data-slot="breadcrumb"
      />
    );
  },
);

export const BreadcrumbList = forwardRef<
  HTMLOListElement,
  BreadcrumbListProps
>(function BreadcrumbList({ className, ...props }, ref) {
  return (
    <ol
      {...props}
      ref={ref}
      className={joinClasses(
        "m-0 flex min-w-0 flex-wrap list-none items-center gap-glossy-2 p-0 text-glossy-sm",
        className,
      )}
      data-slot="breadcrumb-list"
    />
  );
});

export const BreadcrumbItem = forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  function BreadcrumbItem({ className, ...props }, ref) {
    return (
      <li
        {...props}
        ref={ref}
        className={joinClasses(
          "inline-flex min-w-0 items-center gap-glossy-2",
          className,
        )}
        data-slot="breadcrumb-item"
      />
    );
  },
);

export const BreadcrumbLink = forwardRef<
  HTMLAnchorElement,
  BreadcrumbLinkProps
>(function BreadcrumbLink(
  { asChild = false, className, ...props },
  ref,
) {
  const Component = asChild ? Slot : "a";

  return (
    <Component
      {...props}
      ref={ref}
      className={joinClasses(
        "min-w-0 truncate rounded-glossy-sm text-glossy-foreground/70 transition-colors hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus motion-reduce:transition-none",
        className,
      )}
      data-slot="breadcrumb-link"
    />
  );
});

export const BreadcrumbPage = forwardRef<
  HTMLSpanElement,
  BreadcrumbPageProps
>(function BreadcrumbPage(
  { "aria-current": ariaCurrent = "page", className, ...props },
  ref,
) {
  return (
    <span
      {...props}
      ref={ref}
      aria-current={ariaCurrent}
      className={joinClasses(
        "min-w-0 truncate font-medium text-glossy-foreground",
        className,
      )}
      data-slot="breadcrumb-page"
    />
  );
});

export const BreadcrumbSeparator = forwardRef<
  HTMLLIElement,
  BreadcrumbSeparatorProps
>(function BreadcrumbSeparator({ children, className, ...props }, ref) {
  return (
    <li
      {...props}
      ref={ref}
      aria-hidden="true"
      className={joinClasses(
        "inline-flex shrink-0 select-none items-center text-glossy-foreground/45 [&>svg]:size-3.5 [&>svg]:shrink-0",
        className,
      )}
      data-slot="breadcrumb-separator"
      role="presentation"
    >
      {children ?? (
        <svg
          aria-hidden="true"
          className="size-3.5 rtl:rotate-180"
          fill="none"
          viewBox="0 0 16 16"
        >
          <path
            d="m6 3 5 5-5 5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      )}
    </li>
  );
});

export const BreadcrumbEllipsis = forwardRef<
  HTMLSpanElement,
  BreadcrumbEllipsisProps
>(function BreadcrumbEllipsis({ className, ...props }, ref) {
  return (
    <span
      {...props}
      ref={ref}
      className={joinClasses(
        "inline-flex items-center justify-center text-glossy-foreground/60",
        className,
      )}
      data-slot="breadcrumb-ellipsis"
    >
      <span aria-hidden="true">...</span>
      <span className="sr-only">More pages</span>
    </span>
  );
});
