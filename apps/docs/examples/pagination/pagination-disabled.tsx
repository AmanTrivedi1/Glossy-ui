import { Pagination } from "@glossy-ui/react";

export function PaginationDisabled() {
  return <Pagination totalPages={10} defaultPage={4} disabled />;
}
