import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@glossy-ui/react";

export function ProgressRtl() {
  return (
    <div dir="rtl" lang="ar">
      <Progress
        aria-label="تقدم الرفع"
        className="max-w-sm"
        value={64}
      >
        <div className="flex items-center justify-between gap-glossy-3">
          <ProgressLabel>تقدم الرفع</ProgressLabel>
          <ProgressValue />
        </div>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
    </div>
  );
}
