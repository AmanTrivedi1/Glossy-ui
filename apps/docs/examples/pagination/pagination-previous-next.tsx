"use client";

import { useState } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@glossy-ui/react";

export function PaginationPreviousNext() {
  const [page, setPage] = useState(1);

  return (
    <div className="grid justify-items-center gap-glossy-3">
      <Pagination page={page} totalPages={8} onPageChange={setPage}>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious />
          </PaginationItem>
          <PaginationItem>
            <span aria-live="polite" className="px-glossy-2 text-glossy-sm">
              Page {page} of 8
            </span>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
