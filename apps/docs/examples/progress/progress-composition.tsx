import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@glossy-ui/react";

export function ProgressComposition() {
  return (
    <Progress
      aria-label="Upload progress"
      className="max-w-sm"
      value={56}
    >
      <div className="flex items-center justify-between gap-glossy-3">
        <ProgressLabel>Upload progress</ProgressLabel>
        <ProgressValue />
      </div>
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </Progress>
  );
}
