import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
} from "@glossy-ui/react";

export function ProgressLabelExample() {
  return (
    <Progress aria-label="Preparing your workspace" className="max-w-sm" value={72}>
      <ProgressLabel>Preparing your workspace</ProgressLabel>
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </Progress>
  );
}
