"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@glossy-ui/react";

const items = ["Collect ideas", "Set priorities", "Share progress"];

export function CarouselDemo() {
  return (
    <section
      aria-labelledby="carousel-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2 className="text-glossy-xl font-semibold" id="carousel-demo-heading">
          Carousel
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          Embla-powered slides imported from the public package entry point.
        </p>
      </div>
      <Carousel aria-label="Project workflow">
        <CarouselContent>
          {items.map((item, index) => (
            <CarouselItem key={item}>
              <Card variant="glass">
                <CardHeader>
                  <p className="text-glossy-xs text-glossy-primary">
                    Phase {index + 1}
                  </p>
                  <CardTitle>{item}</CardTitle>
                </CardHeader>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
}
