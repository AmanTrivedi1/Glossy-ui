import type { ReactNode } from "react";
import { Separator } from "@glossy-ui/react";

type DocsSectionProps = {
  children: ReactNode;
  description?: string;
  id: string;
  title: string;
};

export function DocsSection({
  children,
  description,
  id,
  title,
}: DocsSectionProps) {
  return (
    <section
      aria-labelledby={id}
      className="pb-glossy-8"
    >
      <Separator className="mb-glossy-8" />
      <div className="mb-glossy-5">
        <h2 className="scroll-mt-24 text-glossy-xl font-semibold tracking-tight" id={id}>
          {title}
        </h2>
        {description ? (
          <p className="mt-glossy-2 text-glossy-sm text-glossy-foreground/70">
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
