import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@glossy-ui/react";

export function ProgressDemo() {
  return (
    <section
      aria-labelledby="progress-demo-heading"
      className="grid gap-glossy-4 rounded-glossy-xl border border-glossy-border bg-glossy-surface p-glossy-6"
    >
      <div>
        <h2 className="text-glossy-xl font-semibold" id="progress-demo-heading">
          Progress consumer
        </h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A labelled progress indicator imported from the public package.
        </p>
      </div>
      <Progress aria-label="Deployment progress" value={72}>
        <div className="flex items-center justify-between gap-glossy-3">
          <ProgressLabel>Deploying release</ProgressLabel>
          <ProgressValue />
        </div>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
    </section>
  );
}
