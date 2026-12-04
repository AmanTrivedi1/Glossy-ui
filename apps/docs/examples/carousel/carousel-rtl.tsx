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

const stories = ["أفكار جديدة", "مساحة مشتركة", "خطوات أوضح"];

export function CarouselRtl() {
  return (
    <Carousel
      aria-label="قصص المجتمع"
      className="max-w-xl"
      dir="rtl"
      opts={{ align: "start", direction: "rtl" }}
    >
      <CarouselContent>
        {stories.map((story, index) => (
          <CarouselItem key={story}>
            <Card variant="glass">
              <CardHeader>
                <p className="text-glossy-xs text-glossy-primary">
                  {`0${index + 1}`}
                </p>
                <CardTitle>{story}</CardTitle>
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
