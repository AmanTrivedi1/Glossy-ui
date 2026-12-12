import Link from "next/link";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-4xl flex-col items-center pb-glossy-12 pt-glossy-16 text-center sm:pb-glossy-16 sm:pt-24 lg:pt-28 ">
      <p className="inline-flex items-center gap-glossy-2 rounded-glossy-full border border-glossy-border bg-glossy-surface/75 px-glossy-4 py-glossy-2 text-glossy-xs font-medium text-glossy-foreground/80 shadow-glossy-sm backdrop-blur-md">
        <span
          aria-hidden="true"
          className="size-2 rounded-glossy-full bg-glossy-primary shadow-glossy-sm"
        />
        Open-source React component library
      </p>

      <h1 className="mt-glossy-6 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-8xl">
        Interfaces that
        <span className="mt-glossy-1 block bg-gradient-to-r from-glossy-primary via-violet-400 to-glossy-primary bg-clip-text text-transparent">
          catch the light.
        </span>
      </h1>

      <p className="mt-glossy-6 max-w-2xl text-glossy-base text-glossy-foreground/75 sm:text-glossy-lg">
        Glossy UI is an independent React component collection with editable
        source installs through its CLI and hosted registry, built around
        luminous glass surfaces and thoughtful design tokens.
      </p>

      <div className="mt-glossy-8 flex w-full flex-col justify-center gap-glossy-3 sm:w-auto sm:flex-row">
        <Link
          className="inline-flex min-h-control items-center justify-center rounded-glossy-full bg-glossy-primary px-glossy-6 py-glossy-3 text-glossy-sm font-semibold text-glossy-primary-foreground shadow-glossy-raised hover:brightness-110 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus"
          href="/docs/installation"
        >
          Get started
        </Link>
        <Link
          className="inline-flex min-h-control items-center justify-center rounded-glossy-full border border-glossy-border bg-glossy-surface/70 px-glossy-6 py-glossy-3 text-glossy-sm font-medium text-glossy-foreground shadow-glossy-sm backdrop-blur-md hover:bg-glossy-surface-raised focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus"
          href="/components/button"
        >
          Browse components
        </Link>
      </div>

      <div className="mt-glossy-8 flex w-full max-w-sm items-center justify-between gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface/65 px-glossy-4 py-glossy-3 text-left shadow-glossy-sm backdrop-blur-md sm:w-auto sm:min-w-80">
        <div>
          <p className="text-glossy-xs font-medium text-glossy-foreground/70">
            Initialize a project
          </p>
          <code className="mt-glossy-1 block font-mono text-glossy-sm text-glossy-foreground">
            npx @glossy-ui/cli init
          </code>
        </div>
        <span className="rounded-glossy-full border border-glossy-border px-glossy-3 py-glossy-1 text-glossy-xs text-glossy-foreground/70">
          npm
        </span>
      </div>
    </section>
  );
}
