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
            href="/docs/introduction"
          >
            Docs
          </Link>
          <Link
            className="rounded-glossy-sm hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus"
            href="/components/button"
          >
            Components
          </Link>
          <a
            className="rounded-glossy-sm hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus"
            href="https://github.com/AmanTrivedi1/Glossy-ui"
            rel="noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          <a
            className="rounded-glossy-sm hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus"
            href="https://www.npmjs.com/package/@glossy-ui/cli"
            rel="noreferrer"
            target="_blank"
          >
            npm CLI
          </a>
        </nav>
      </div>
    </footer>
  );
}
