"use client";

import { useState } from "react";
import { Pagination } from "@glossy-ui/react";

export function PaginationPageInfo() {
  const [page, setPage] = useState(1);
  const totalPages = 24;

  return (
    <div className="grid justify-items-center gap-glossy-3">
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
      <p aria-live="polite" className="text-glossy-sm text-glossy-foreground/70">
        Showing page {page} of {totalPages}
      </p>
    </div>
  );
}
