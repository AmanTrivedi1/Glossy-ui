"use client";

import { useState } from "react";
import { Slider } from "@glossy-ui/react";

export function SliderControlled() {
  const [values, setValues] = useState([28, 72]);

  return (
    <div className="grid w-full max-w-sm gap-glossy-3">
      <Slider
        aria-label="Temperature range"
        minStepsBetweenThumbs={2}
        onValueChange={setValues}
        value={values}
      />
      <output className="text-glossy-xs text-glossy-foreground/70">
        Temperature range: {values[0] ?? 0} to {values[1] ?? 0}
      </output>
    </div>
  );
}
