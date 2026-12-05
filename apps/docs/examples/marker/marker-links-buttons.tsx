"use client";

import { ArrowUpRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Marker, MarkerContent, MarkerIcon } from "@glossy-ui/react";

export function MarkerLinksButtons() {
  const [message, setMessage] = useState("Ready to retry the review.");

  return (
    <div className="grid justify-items-start gap-glossy-4">
      <Marker asChild>
        <a href="#accessibility">
          <MarkerIcon>
            <ArrowUpRight />
          </MarkerIcon>
          <MarkerContent>Read the accessibility notes</MarkerContent>
        </a>
      </Marker>
      <Marker asChild>
        <button
          onClick={() => setMessage("Review restarted.")}
          type="button"
        >
          <MarkerIcon>
            <RotateCcw />
          </MarkerIcon>
          <MarkerContent>Restart review</MarkerContent>
        </button>
      </Marker>
      <p className="m-0 text-glossy-xs text-glossy-foreground/70" role="status">
        {message}
      </p>
    </div>
  );
}
