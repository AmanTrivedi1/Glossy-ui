import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Separator,
} from "@glossy-ui/react";

export function CardGlassComposition() {
  return (
    <div className="card-glass-environment w-full rounded-glossy-xl border border-glossy-border p-glossy-3 sm:p-glossy-4">
      <Card variant="glass">
        <CardHeader>
          <CardTitle>Search or ask</CardTitle>
          <CardDescription>
            Find something across your workspace.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul aria-label="Search destinations" className="grid">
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
        <CardFooter>
          <span className="text-glossy-xs text-glossy-foreground/75">
            Shared Liquid Glass material
          </span>
        </CardFooter>
      </Card>
    </div>
  );
}
