import Image from "next/image";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@glossy-ui/react";

const tracks = [
  {
    alt: "City lights after dark",
    artist: "Neon Dreams",
    duration: "3:45",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=320&auto=format&fit=crop&q=80",
    title: "Midnight City Lights",
  },
  {
    alt: "Warm coffee on a table",
    artist: "The Morning Brew",
    duration: "4:05",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=320&auto=format&fit=crop&q=80",
    title: "Coffee Shop Conversations",
  },
];

export function ItemImage() {
  return (
    <div className="grid w-full max-w-xl gap-glossy-2">
      {tracks.map((track) => (
        <Item key={track.title} variant="outline">
          <ItemMedia variant="image">
            <Image
              alt={track.alt}
              height={240}
              src={track.image}
              unoptimized
              width={320}
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{track.title}</ItemTitle>
            <ItemDescription>{track.artist}</ItemDescription>
          </ItemContent>
          <span className="shrink-0 text-glossy-xs text-glossy-foreground/65">
            {track.duration}
          </span>
        </Item>
      ))}
    </div>
  );
}
