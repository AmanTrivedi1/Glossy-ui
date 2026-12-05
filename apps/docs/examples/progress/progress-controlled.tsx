"use client";

import { useState } from "react";
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  Slider,
} from "@glossy-ui/react";

export function ProgressControlled() {
  const [value, setValue] = useState(42);

  return (
    <div className="grid w-full max-w-sm gap-glossy-4">
      <Progress aria-label="Upload progress" value={value}>
        <div className="flex items-center justify-between gap-glossy-3">
          <ProgressLabel>Upload progress</ProgressLabel>
          <ProgressValue />
        </div>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
      <Slider
        aria-label="Upload progress value"
        max={100}
        min={0}
        onValueChange={(values) => setValue(values[0] ?? 0)}
        value={[value]}
      />
    </div>
  );
}
