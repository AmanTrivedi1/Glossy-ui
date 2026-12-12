import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  Separator,
} from "@glossy-ui/react";

export function Showcase() {
  return (
    <section
      aria-labelledby="showcase-heading"
      className="scroll-mt-28 pb-glossy-16 sm:pb-24"
      id="components"
    >
      <div className="mb-glossy-6 flex flex-col gap-glossy-3 sm:mb-glossy-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-glossy-xs font-semibold uppercase tracking-[0.18em] text-glossy-primary">
            Component showcase
          </p>
          <h2
            className="mt-glossy-2 text-glossy-2xl font-semibold tracking-tight sm:text-3xl"
            id="showcase-heading"
          >
            A surface shaped by its surroundings.
          </h2>
        </div>
        <Link
          className="inline-flex w-fit items-center gap-glossy-2 rounded-glossy-md text-glossy-sm font-medium text-glossy-primary hover:underline focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus"
          href="/components/card"
        >
          Explore Card documentation
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="marketing-showcase-stage flex min-h-96 items-center justify-center border border-glossy-border px-glossy-4 py-glossy-12 sm:px-glossy-10 sm:py-16">
        <span aria-hidden="true" className="marketing-orb marketing-orb-blue" />
        <span
          aria-hidden="true"
          className="marketing-orb marketing-orb-violet"
        />
        <span aria-hidden="true" className="marketing-orb marketing-orb-teal" />
        <span aria-hidden="true" className="marketing-orb marketing-orb-rose" />

        <Card
          className="relative z-10 w-full max-w-2xl overflow-hidden"
          variant="glass"
        >
          <CardHeader className="gap-glossy-4">
            <div className="flex flex-wrap items-center justify-between gap-glossy-3">
              <Badge variant="secondary">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-glossy-full bg-glossy-primary"
                />
                Card / Glass
              </Badge>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="sm" type="button" variant="glass">
                    Quick actions
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Component options</DropdownMenuLabel>
                  <DropdownMenuItem asChild>
                    <Link href="/docs/installation">Install components</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <a
                      href="https://github.com/AmanTrivedi1/Glossy-ui/blob/main/packages/react/src/components/card/card.tsx"
                      rel="noreferrer"
                      target="_blank"
                    >
                      View Card source
                    </a>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <CardTitle className="text-glossy-2xl sm:text-3xl">
              The quiet confidence of glass.
            </CardTitle>
            <CardDescription className="max-w-xl text-glossy-base">
              A translucent surface with soft reflections, fine borders, and
              enough depth to let the content breathe.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="grid gap-glossy-3 sm:grid-cols-3">
              <div className="rounded-glossy-lg border border-glossy-glass-border bg-glossy-surface/45 p-glossy-4">
                <p className="text-glossy-xs font-medium text-glossy-foreground/65">
                  Material
                </p>
                <p className="mt-glossy-2 text-glossy-sm font-semibold">
                  Layered, not opaque
                </p>
              </div>
              <div className="rounded-glossy-lg border border-glossy-glass-border bg-glossy-surface/45 p-glossy-4">
                <p className="text-glossy-xs font-medium text-glossy-foreground/65">
                  Theme
                </p>
                <p className="mt-glossy-2 text-glossy-sm font-semibold">
                  Light and dark
                </p>
              </div>
              <div className="rounded-glossy-lg border border-glossy-glass-border bg-glossy-surface/45 p-glossy-4">
                <p className="text-glossy-xs font-medium text-glossy-foreground/65">
                  Composition
                </p>
                <p className="mt-glossy-2 text-glossy-sm font-semibold">
                  Yours to shape
                </p>
              </div>
            </div>
            <Collapsible className="mt-glossy-4">
              <CollapsibleTrigger className="group flex w-full items-center justify-between rounded-glossy-md p-glossy-2 text-start">
                  <span>Explore the glass material</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 text-glossy-foreground/65 transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none"
                  />
              </CollapsibleTrigger>
              <CollapsibleContent className="px-glossy-2 pt-glossy-2 text-glossy-sm leading-relaxed text-glossy-foreground/75">
                  Glossy UI components stay composable: the disclosure behavior
                  comes from the library, while you choose the surrounding
                  surface, spacing, and content.
              </CollapsibleContent>
            </Collapsible>
          </CardContent>

          <Separator />
          <CardFooter className="flex-wrap justify-between pt-glossy-4">
            <span className="text-glossy-xs text-glossy-foreground/70">
              Installable as editable source with the CLI
            </span>
            <Link
              className="rounded-glossy-md text-glossy-sm font-medium text-glossy-primary hover:underline focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus"
              href="/components/card"
            >
              View the component
            </Link>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
