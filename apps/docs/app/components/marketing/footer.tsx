import Link from "next/link";
import { Separator } from "@glossy-ui/react";

export function Footer() {
  return (
    <footer className="pb-glossy-6 text-glossy-xs text-glossy-foreground/65">
      <Separator className="mb-glossy-6" />
      <div className="flex flex-col gap-glossy-4 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Glossy UI · Independent open-source React components · Built with care.
        </p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-glossy-4">
          <Link
            className="rounded-glossy-sm hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus"
            href="/components/card"
          >
            Docs
          </Link>
          <Link
            className="rounded-glossy-sm hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus"
            href="#components"
          >
            Components
          </Link>
          <span title="The repository URL has not been configured yet">
            GitHub link coming soon
          </span>
        </nav>
      </div>
    </footer>
  );
}
