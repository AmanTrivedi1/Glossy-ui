"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@glossy-ui/react";

export function BadgeLink() {
  return (
    <Badge asChild variant="link">
      <Link href="/docs/changelog">
        View release notes
        <ArrowUpRight aria-hidden="true" />
      </Link>
    </Badge>
  );
}
