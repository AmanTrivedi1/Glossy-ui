"use client";

import Image from "next/image";
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@glossy-ui/react";

const images = [
  {
    alt: "Sunlit studio interior",
    name: "studio-reference.jpg",
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&auto=format&fit=crop&q=80",
    size: "820 KB",
  },
  {
    alt: "Desk by a bright window",
    name: "desk-reference.jpg",
    src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&auto=format&fit=crop&q=80",
    size: "1.1 MB",
  },
];

export function AttachmentImages() {
  return (
    <AttachmentGroup
      aria-label="Workspace image attachments"
      className="pb-glossy-2"
      tabIndex={0}
    >
      {images.map((image) => (
        <Attachment
          className="max-w-64"
          key={image.name}
          orientation="vertical"
          size="sm"
        >
          <AttachmentMedia variant="image">
            <Image
              alt={image.alt}
              height={600}
              src={image.src}
              unoptimized
              width={800}
            />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{image.name}</AttachmentTitle>
            <AttachmentDescription>JPG · {image.size}</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      ))}
    </AttachmentGroup>
  );
}
