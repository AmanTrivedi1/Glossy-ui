"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@glossy-ui/react";

const teammates = [
  {
    alt: "Avery Chen",
    fallback: "AC",
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&crop=faces",
  },
  {
    alt: "Jordan Lee",
    fallback: "JL",
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop&crop=faces",
  },
  { alt: "", fallback: "MR" },
];

export function AvatarGroupExample() {
  return (
    <div className="grid gap-glossy-3">
      <AvatarGroup aria-label="Design project contributors" role="group">
        {teammates.map(({ alt, fallback, src }) => (
          <Avatar key={fallback} size="sm">
            {src ? <AvatarImage alt={alt} src={src} /> : null}
            <AvatarFallback>{fallback}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount aria-label="3 more contributors" size="sm">
          +3
        </AvatarGroupCount>
      </AvatarGroup>
      <p className="text-glossy-xs text-glossy-foreground/70">
        Six people are collaborating on the design review.
      </p>
    </div>
  );
}
