import Image from "next/image";
import {
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@glossy-ui/react";

export function CardImage() {
  return (
    <Card className="w-full max-w-md overflow-hidden">
      <Image
        alt="Attendees gathered at a technology meetup"
        className="aspect-[16/9] w-full object-cover"
        decoding="async"
        height={675}
        loading="lazy"
        src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85"
        unoptimized
        width={1200}
      />
      <CardHeader>
        <CardTitle>Design systems meetup</CardTitle>
        <CardDescription>
          A practical talk on component APIs, accessibility, and shipping faster.
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button className="w-full" type="button">
          View Event
        </Button>
      </CardFooter>
    </Card>
  );
}
