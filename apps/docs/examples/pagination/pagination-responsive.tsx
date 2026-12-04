import { Pagination } from "@glossy-ui/react";

export function PaginationResponsive() {
  return (
    <div className="w-full max-w-full">
      <Pagination
        aria-label="Responsive results pagination"
        className="w-full"
        totalPages={18}
        defaultPage={9}
      />
    </div>
  );
}
