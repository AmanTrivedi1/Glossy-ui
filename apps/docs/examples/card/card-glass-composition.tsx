import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Separator,
} from "@glossy-ui/react";

function GlassCardPreview({ theme }: { theme: "light" | "dark" }) {
  const isLight = theme === "light";

  return (
    <section
      aria-label={`${isLight ? "Light" : "Dark"} theme Card preview`}
      className={`${theme} min-w-0 rounded-glossy-lg border border-glossy-border bg-glossy-background p-glossy-4 text-glossy-foreground`}
      id={`${theme}-preview`}
    >
      <h3 className="mb-glossy-3 text-glossy-sm font-medium">
        {isLight ? "Light theme" : "Dark theme"}
      </h3>
      <div className="card-glass-environment rounded-glossy-xl border border-glossy-border p-glossy-3 sm:p-glossy-4">
        <Card variant="glass">
          <CardHeader>
            <CardTitle>Search or ask</CardTitle>
            <CardDescription>
              Find something across your workspace.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul
              aria-label="Search destinations"
              className="grid"
            >
              <li className="pt-glossy-3 text-glossy-sm">
                <span>Applications</span>
                <Separator className="mt-glossy-3" />
              </li>
              <li className="pt-glossy-3 text-glossy-sm">
                <span>Files</span>
                <Separator className="mt-glossy-3" />
              </li>
              <li className="py-glossy-3 text-glossy-sm">
                <span>Actions</span>
              </li>
            </ul>
          </CardContent>
          <CardFooter className="justify-between">
            <span className="text-glossy-xs text-glossy-foreground/75">
              Shared Liquid Glass material
            </span>
            <a
              className="text-glossy-sm font-medium text-glossy-primary underline-offset-4 hover:underline focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus"
              href={isLight ? "#dark-preview" : "#light-preview"}
            >
              Compare
            </a>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}

export function CardGlassComposition() {
  return (
    <div className="grid w-full gap-glossy-4">
      <GlassCardPreview theme="light" />
      <GlassCardPreview theme="dark" />
    </div>
  );
}
