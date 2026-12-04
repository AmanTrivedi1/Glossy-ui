"use client";

import { useState } from "react";
import { Pagination } from "@glossy-ui/react";

export function PaginationControlled() {
  const [page, setPage] = useState(3);

  return (
    <div className="grid justify-items-center gap-glossy-3">
      <Pagination page={page} totalPages={18} onPageChange={setPage} />
      <p aria-live="polite" className="text-glossy-sm text-glossy-foreground/70">
        Current page: {page}
      </p>
    </div>
  );
}
