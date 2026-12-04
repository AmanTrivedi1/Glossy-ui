"use client";

import { useState } from "react";
import { Pagination } from "@glossy-ui/react";

export function PaginationDemo() {
  const [page, setPage] = useState(4);

  return (
    <section className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6">
      <div>
        <h2 className="text-glossy-xl font-semibold">Pagination</h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          Consumer-controlled page navigation. Current page: {page}.
        </p>
      </div>
      <Pagination
        page={page}
        totalPages={12}
        onPageChange={setPage}
        showFirstLast
      />
    </section>
  );
}
