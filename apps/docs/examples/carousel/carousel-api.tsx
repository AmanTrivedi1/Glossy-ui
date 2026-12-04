"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@glossy-ui/react";

const slides = ["Gather ideas", "Shape the plan", "Share the result"];

export function CarouselApiExample() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    const update = () => {
      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap() + 1);
    };

    update();
    api.on("select", update);
    api.on("reInit", update);

    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <div className="grid gap-glossy-3">
      <Carousel
        aria-label="Planning steps"
        opts={{ align: "start", loop: true }}
        setApi={setApi}
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={slide}>
              <Card variant="glass">
                <CardHeader>
                  <p className="text-glossy-xs text-glossy-primary">
                    Step {index + 1}
                  </p>
                  <CardTitle className="pb-glossy-4">{slide}</CardTitle>
                </CardHeader>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <p aria-live="polite" className="text-glossy-xs text-glossy-foreground/70">
        Slide {current} of {count}
      </p>
    </div>
  );
}
