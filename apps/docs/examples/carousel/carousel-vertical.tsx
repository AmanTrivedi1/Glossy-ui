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

const chapters = [
  ["01", "Observe", "Start by noticing the details that shape the experience."],
  ["02", "Arrange", "Bring the useful pieces together with care."],
  ["03", "Refine", "Leave room to adjust as the work becomes clearer."],
];

export function CarouselVertical() {
  return (
    <Carousel
      aria-label="Workshop chapters"
      className="h-80 max-w-lg"
      orientation="vertical"
    >
      <CarouselContent>
        {chapters.map(([number, title, description]) => (
          <CarouselItem key={number}>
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
      <CarouselNext />
    </Carousel>
  );
}
