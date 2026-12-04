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

const projects = [
  {
    name: "Northstar",
    description: "A focused space for product planning and team decisions.",
  },
  {
    name: "Fieldnotes",
    description: "A shared notebook for research, interviews, and insights.",
  },
  {
    name: "Daybreak",
    description: "A calmer way to organize the work that matters today.",
  },
];

export function CarouselBasic() {
  return (
    <Carousel aria-label="Featured projects" className="max-w-3xl">
      <CarouselContent>
        {projects.map((project) => (
          <CarouselItem key={project.name} className="sm:basis-1/2">
            <Card className="h-full" variant="glass">
              <CardHeader>
                <CardTitle>{project.name}</CardTitle>
                <CardDescription className="pb-glossy-4">{project.description}</CardDescription>
              </CardHeader>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious  />
      <CarouselNext  />
    </Carousel>
  );
}
