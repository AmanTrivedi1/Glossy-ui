"use client";

import { useState } from "react";
import { Slider } from "@glossy-ui/react";

export function SliderValue() {
  const [value, setValue] = useState([35]);

  return (
    <div className="grid w-full max-w-sm gap-glossy-3">
      <div className="flex items-center justify-between gap-glossy-3">
        <span className="text-glossy-sm font-medium">Brightness</span>
        <output className="text-glossy-sm tabular-nums text-glossy-foreground/70">
          {value[0] ?? 0}%
        </output>
      </div>
      <Slider
        aria-label="Brightness"
        max={100}
        min={0}
        onValueChange={setValue}
        value={value}
      />
    </div>
  );
}
