"use client";

import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { Button, type ButtonProps } from "../button/index.js";

type PaginationContextValue = {
  page: number;
  totalPages: number;
  disabled: boolean;
  goToPage: (page: number) => void;
};

const PaginationContext = createContext<PaginationContextValue | null>(null);

function usePaginationContext() {
  const context = useContext(PaginationContext);
  if (!context) {
    throw new Error(
      "Pagination parts must be rendered inside a Pagination component.",
    );
  }
  return context;
}

function normalizeTotalPages(totalPages: number) {
  return Number.isFinite(totalPages) ? Math.max(0, Math.floor(totalPages)) : 0;
}

function normalizePage(page: number, totalPages: number) {
  if (totalPages === 0) return 0;
  const normalizedPage = Number.isFinite(page) ? Math.floor(page) : 1;
  return Math.min(totalPages, Math.max(1, normalizedPage));
}

type PageItem = number | "ellipsis-start" | "ellipsis-end";

function createPageItems(
  totalPages: number,
  page: number,
  siblingCount: number,
): PageItem[] {
  if (totalPages === 0) return [];

  const siblings = Number.isFinite(siblingCount)
    ? Math.max(0, Math.floor(siblingCount))
    : 1;
  const maximumVisiblePages = siblings * 2 + 5;

  if (totalPages <= maximumVisiblePages) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const firstSibling = Math.max(page - siblings, 2);
  const lastSibling = Math.min(page + siblings, totalPages - 1);
  const hasStartGap = firstSibling > 2;
  const hasEndGap = lastSibling < totalPages - 1;

  if (!hasStartGap && hasEndGap) {
    const visibleEnd = Math.min(totalPages - 1, siblings * 2 + 3);
    return [
      ...Array.from({ length: visibleEnd }, (_, index) => index + 1),
      "ellipsis-end",
      totalPages,
    ];
  }

  if (hasStartGap && !hasEndGap) {
    const visibleStart = Math.max(2, totalPages - (siblings * 2 + 2));
    return [
      1,
      "ellipsis-start",
      ...Array.from(
        { length: totalPages - visibleStart },
        (_, index) => visibleStart + index,
      ),
      totalPages,
    ];
  }

  return [
    1,
    "ellipsis-start",
    ...Array.from(
      { length: lastSibling - firstSibling + 1 },
      (_, index) => firstSibling + index,
    ),
    "ellipsis-end",
    totalPages,
  ];
}

export type PaginationProps = Omit<
  ComponentPropsWithoutRef<"nav">,
  "onChange"
> & {
  totalPages: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  siblingCount?: number;
  showFirstLast?: boolean;
  disabled?: boolean;
  children?: ReactNode;
};

export type PaginationContentProps = ComponentPropsWithoutRef<"ul">;
export type PaginationItemProps = ComponentPropsWithoutRef<"li">;
export type PaginationLinkProps = Omit<ButtonProps, "variant"> & {
  page: number;
};
export type PaginationPreviousProps = ButtonProps;
export type PaginationNextProps = ButtonProps;
export type PaginationFirstProps = ButtonProps;
export type PaginationLastProps = ButtonProps;
export type PaginationEllipsisProps = ComponentPropsWithoutRef<"span">;

function joinClasses(...classNames: Array<string | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

export function Pagination({
  children,
  className,
  page: controlledPage,
  defaultPage = 1,
  disabled = false,
  onPageChange,
  showFirstLast = false,
  siblingCount = 1,
  totalPages: rawTotalPages,
  ...props
}: PaginationProps) {
  const totalPages = normalizeTotalPages(rawTotalPages);
  const isControlled = controlledPage !== undefined;
  const [uncontrolledPage, setUncontrolledPage] = useState(() =>
    normalizePage(defaultPage, totalPages),
  );
  const page = normalizePage(
    isControlled ? controlledPage : uncontrolledPage,
    totalPages,
  );

  useEffect(() => {
    if (!isControlled) {
      setUncontrolledPage((currentPage) =>
        normalizePage(currentPage, totalPages),
      );
    }
  }, [isControlled, totalPages]);

  const goToPage = (requestedPage: number) => {
    const nextPage = normalizePage(requestedPage, totalPages);
    if (disabled || nextPage === 0 || nextPage === page) return;
    if (!isControlled) setUncontrolledPage(nextPage);
    onPageChange?.(nextPage);
  };

  const context = { page, totalPages, disabled, goToPage };
  const pageItems = createPageItems(totalPages, page, siblingCount);

  return (
    <PaginationContext.Provider value={context}>
      <nav
        {...props}
        aria-label={props["aria-label"] ?? "Pagination"}
        className={joinClasses("glossy-pagination", className)}
        data-slot="pagination"
      >
        {children ?? (
          <PaginationContent>
            {showFirstLast ? (
              <PaginationItem>
                <PaginationFirst aria-label="Go to first page">
                  First
                </PaginationFirst>
              </PaginationItem>
            ) : null}
            <PaginationItem>
              <PaginationPrevious aria-label="Go to previous page">
                Previous
              </PaginationPrevious>
            </PaginationItem>
            {pageItems.map((item) =>
              typeof item === "number" ? (
                <PaginationItem key={item}>
                  <PaginationLink page={item}>{item}</PaginationLink>
                </PaginationItem>
              ) : (
                <PaginationItem key={item}>
                  <PaginationEllipsis />
                </PaginationItem>
              ),
            )}
            <PaginationItem>
              <PaginationNext aria-label="Go to next page">Next</PaginationNext>
            </PaginationItem>
            {showFirstLast ? (
              <PaginationItem>
                <PaginationLast aria-label="Go to last page">Last</PaginationLast>
              </PaginationItem>
            ) : null}
          </PaginationContent>
        )}
      </nav>
    </PaginationContext.Provider>
  );
}

export const PaginationContent = forwardRef<
  HTMLUListElement,
  PaginationContentProps
>(function PaginationContent({ className, ...props }, ref) {
  return (
    <ul
      {...props}
      ref={ref}
      className={joinClasses("glossy-pagination-list", className)}
      data-slot="pagination-content"
    />
  );
});

export const PaginationItem = forwardRef<HTMLLIElement, PaginationItemProps>(
  function PaginationItem({ className, ...props }, ref) {
    return (
      <li
        {...props}
        ref={ref}
        className={joinClasses("glossy-pagination-item", className)}
        data-slot="pagination-item"
      />
    );
  },
);

export function PaginationLink({
  page: requestedPage,
  children,
  className,
  disabled: buttonDisabled = false,
  onClick,
  type = "button",
  ...props
}: PaginationLinkProps) {
  const context = usePaginationContext();
  const isCurrent = requestedPage === context.page;
  const isInvalidPage =
    !Number.isInteger(requestedPage) ||
    requestedPage < 1 ||
    requestedPage > context.totalPages;

  return (
    <Button
      {...props}
      aria-current={isCurrent ? "page" : undefined}
      aria-label={props["aria-label"] ?? `Page ${requestedPage}`}
      className={joinClasses(
        "glossy-pagination-page min-w-9",
        className,
      )}
      data-slot="pagination-link"
      disabled={context.disabled || buttonDisabled || isInvalidPage}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) context.goToPage(requestedPage);
      }}
      size="sm"
      type={type}
      variant={isCurrent ? "default" : "glass"}
    >
      {children ?? requestedPage}
    </Button>
  );
}

function Chevron({ direction }: { direction: "back" | "forward" }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      viewBox="0 0 16 16"
      className="size-4 rtl:rotate-180"
    >
      <path
        d={direction === "back" ? "m10 3.5-4.5 4.5 4.5 4.5" : "m6 3.5 4.5 4.5L6 12.5"}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function PaginationControl({
  children,
  className,
  disabled: buttonDisabled = false,
  onClick,
  targetPage,
  type = "button",
  ...props
}: ButtonProps & { targetPage: (context: PaginationContextValue) => number }) {
  const context = usePaginationContext();
  const target = targetPage(context);
  const atBoundary = target === context.page;

  return (
    <Button
      {...props}
      className={joinClasses("glossy-pagination-control", className)}
      data-slot="pagination-control"
      disabled={
        context.disabled ||
        buttonDisabled ||
        context.totalPages === 0 ||
        atBoundary
      }
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) context.goToPage(target);
      }}
      size="sm"
      type={type}
      variant="glass"
    >
      {children}
    </Button>
  );
}

export function PaginationPrevious(props: PaginationPreviousProps) {
  return (
    <PaginationControl
      {...props}
      aria-label={props["aria-label"] ?? "Go to previous page"}
      targetPage={(context) => Math.max(1, context.page - 1)}
    >
      {props.children ?? (
        <>
          <Chevron direction="back" />
          <span className="sr-only">Previous page</span>
        </>
      )}
    </PaginationControl>
  );
}

export function PaginationNext(props: PaginationNextProps) {
  return (
    <PaginationControl
      {...props}
      aria-label={props["aria-label"] ?? "Go to next page"}
      targetPage={(context) => Math.min(context.totalPages, context.page + 1)}
    >
      {props.children ?? (
        <>
          <span className="sr-only">Next page</span>
          <Chevron direction="forward" />
        </>
      )}
    </PaginationControl>
  );
}

function DoubleChevron({ direction }: { direction: "back" | "forward" }) {
  return (
    <svg
      aria-hidden="true"
      className="size-4 rtl:rotate-180"
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        d={
          direction === "back"
            ? "m7 3.5-4.5 4.5L7 12.5m6-9-4.5 4.5 4.5 4.5"
            : "m9 3.5 4.5 4.5L9 12.5m-6-9 4.5 4.5L3 12.5"
        }
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function PaginationFirst(props: PaginationFirstProps) {
  return (
    <PaginationControl
      {...props}
      aria-label={props["aria-label"] ?? "Go to first page"}
      targetPage={() => 1}
    >
      {props.children ?? <DoubleChevron direction="back" />}
    </PaginationControl>
  );
}

export function PaginationLast(props: PaginationLastProps) {
  return (
    <PaginationControl
      {...props}
      aria-label={props["aria-label"] ?? "Go to last page"}
      targetPage={(context) => context.totalPages}
    >
      {props.children ?? <DoubleChevron direction="forward" />}
    </PaginationControl>
  );
}

export const PaginationEllipsis = forwardRef<
  HTMLSpanElement,
  PaginationEllipsisProps
>(function PaginationEllipsis({ children, className, ...props }, ref) {
  return (
    <span
      {...props}
      ref={ref}
      aria-label={props["aria-label"] ?? "More pages"}
      className={joinClasses("glossy-pagination-ellipsis", className)}
      data-slot="pagination-ellipsis"
      role="img"
    >
      {children ?? "…"}
    </span>
  );
});
