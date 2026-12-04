"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@glossy-ui/react";

const updates = [
  ["01", "A thoughtful start", "Set up a clear home for your team's work."],
  ["02", "Shared context", "Keep decisions and notes close to each project."],
  ["03", "Room to focus", "Bring the next important action into view."],
  ["04", "A steady rhythm", "Make progress visible without adding noise."],
];

export function CarouselSizes() {
  return (
    <Carousel aria-label="Product principles" opts={{ align: "start" }}>
      <CarouselContent>
        {updates.map(([number, title, description]) => (
          <CarouselItem
            key={number}
            className="sm:basis-1/2 lg:basis-1/3"
          >
            <Card className="h-full" variant="glass">
              <CardHeader>
                <p className="text-glossy-xs font-semibold text-glossy-primary">
                  {number}
                </p>
                <CardTitle>{title}</CardTitle>
                <CardDescription className="pb-glossy-4">{description}</CardDescription>
              </CardHeader>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext    />
    </Carousel>
  );
}
