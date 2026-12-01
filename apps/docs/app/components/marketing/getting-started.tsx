import Link from "next/link";

export function GettingStarted() {
  return (
    <section
      aria-labelledby="getting-started-heading"
      className="scroll-mt-28 pb-glossy-16 sm:pb-24"
      id="getting-started"
    >
      <div className="rounded-glossy-xl border border-glossy-border bg-glossy-surface/65 p-glossy-6 shadow-glossy-raised backdrop-blur-xl sm:p-glossy-8 lg:p-glossy-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-glossy-xs font-semibold uppercase tracking-[0.18em] text-glossy-primary">
            Start with what exists
          </p>
          <h2
            className="mt-glossy-3 text-glossy-2xl font-semibold tracking-tight sm:text-4xl"
            id="getting-started-heading"
          >
            Build something that glows.
          </h2>
          <p className="mt-glossy-3 text-glossy-sm text-glossy-foreground/70 sm:text-glossy-base">
            Explore the Card documentation today. Editable source installation
            through the CLI and registry is a planned milestone.
          </p>
        </div>

        <div className="mx-auto mt-glossy-8 grid max-w-4xl gap-glossy-4 md:grid-cols-2">
          <article className="rounded-glossy-xl border border-glossy-border bg-glossy-surface/70 p-glossy-5 sm:p-glossy-6">
            <p className="text-glossy-xs font-semibold uppercase tracking-[0.14em] text-glossy-primary">
              Available now
            </p>
            <h3 className="mt-glossy-3 text-glossy-lg font-semibold">
              Explore the Card
            </h3>
            <p className="mt-glossy-2 text-glossy-sm text-glossy-foreground/70">
              See the real component API, variants, and light/dark examples.
            </p>
            <Link
              className="mt-glossy-5 inline-flex min-h-control items-center justify-center rounded-glossy-full bg-glossy-primary px-glossy-5 py-glossy-2 text-glossy-sm font-medium text-glossy-primary-foreground hover:brightness-110 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus"
              href="/components/card"
            >
              Read the docs
            </Link>
          </article>

          <article className="rounded-glossy-xl border border-glossy-border bg-glossy-surface/70 p-glossy-5 sm:p-glossy-6">
            <div className="flex items-center justify-between gap-glossy-3">
              <p className="text-glossy-xs font-semibold uppercase tracking-[0.14em] text-glossy-primary">
                Planned
              </p>
              <span className="rounded-glossy-full border border-glossy-border px-glossy-3 py-glossy-1 text-glossy-xs text-glossy-foreground/70">
                CLI + registry
              </span>
            </div>
            <h3 className="mt-glossy-3 text-glossy-lg font-semibold">
              Own the source
            </h3>
            <p className="mt-glossy-2 text-glossy-sm text-glossy-foreground/70">
              The future registry-only install flow will copy editable
              components into your application. No consumer install command is
              available yet.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
