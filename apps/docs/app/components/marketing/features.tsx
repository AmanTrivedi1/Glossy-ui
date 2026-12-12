const features = [
  {
    number: "01",
    title: "React + TypeScript",
    description:
      "Reusable React components written in TypeScript and available as editable source.",
  },
  {
    number: "02",
    title: "Liquid Glass materials",
    description:
      "Layered translucency, restrained reflections, and readable fallbacks.",
  },
  {
    number: "03",
    title: "Design tokens",
    description:
      "Namespaced CSS variables mapped into Tailwind CSS v4 utilities.",
  },
  {
    number: "04",
    title: "Light and dark themes",
    description:
      "Semantic colors and glass materials adapt to the selected theme.",
  },
  {
    number: "05",
    title: "Accessibility-minded",
    description:
      "Semantic composition, visible focus tokens, and reduced-motion support.",
  },
];

export function Features() {
  return (
    <section
      aria-labelledby="features-heading"
      className="scroll-mt-28 pb-glossy-16 sm:pb-24"
      id="themes"
    >
      <div className="mx-auto mb-glossy-8 max-w-2xl text-center">
        <p className="text-glossy-xs font-semibold uppercase tracking-[0.18em] text-glossy-primary">
          A thoughtful foundation
        </p>
        <h2
          className="mt-glossy-3 text-glossy-2xl font-semibold tracking-tight sm:text-4xl"
          id="features-heading"
        >
          Crafted down to the highlight.
        </h2>
        <p className="mt-glossy-3 text-glossy-sm text-glossy-foreground/70 sm:text-glossy-base">
          Components, materials, and tokens designed to work together.
        </p>
      </div>

      <div className="grid gap-glossy-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <article
            className="rounded-glossy-xl border border-glossy-border bg-glossy-surface/75 p-glossy-5 shadow-glossy-sm backdrop-blur-md sm:p-glossy-6"
            key={feature.number}
          >
            <p className="text-glossy-xs font-semibold tracking-[0.16em] text-glossy-primary">
              {feature.number}
            </p>
            <h3 className="mt-glossy-4 text-glossy-lg font-semibold">
              {feature.title}
            </h3>
            <p className="mt-glossy-2 text-glossy-sm text-glossy-foreground/70">
              {feature.description}
            </p>
          </article>
        ))}

        <article className="rounded-glossy-xl border border-glossy-border bg-glossy-surface/75 p-glossy-5 shadow-glossy-sm backdrop-blur-md sm:p-glossy-6">
          <div className="flex items-center justify-between gap-glossy-3">
            <p className="text-glossy-xs font-semibold tracking-[0.16em] text-glossy-primary">
              06
            </p>
            <span className="rounded-glossy-full border border-glossy-border px-glossy-3 py-glossy-1 text-glossy-xs font-medium text-glossy-foreground/70">
              Available now
            </span>
          </div>
          <h3 className="mt-glossy-4 text-glossy-lg font-semibold">
            CLI + hosted registry
          </h3>
          <p className="mt-glossy-2 text-glossy-sm text-glossy-foreground/70">
            Initialize projects and install selected components as editable
            source with their registry-declared dependencies.
          </p>
        </article>
      </div>
    </section>
  );
}
