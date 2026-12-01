import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@glossy-ui/react";

export function CardVariants() {
  return (
    <div className="grid w-full gap-glossy-3 md:grid-cols-3">
      <Card variant="default">
        <CardHeader>
          <CardTitle>Default</CardTitle>
          <CardDescription>A restrained surface.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-glossy-sm">Everyday content.</p>
        </CardContent>
      </Card>
      <Card variant="glass">
        <CardHeader>
          <CardTitle>Glass</CardTitle>
          <CardDescription>Shared Liquid Glass material.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-glossy-sm">Content over the environment.</p>
        </CardContent>
      </Card>
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Elevated</CardTitle>
          <CardDescription>A raised surface.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-glossy-sm">Added hierarchy.</p>
        </CardContent>
      </Card>
    </div>
  );
}
