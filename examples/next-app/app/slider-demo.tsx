import { Slider } from "@glossy-ui/react";

export function SliderDemo() {
  return (
    <section className="grid gap-glossy-4">
      <div className="grid gap-glossy-1">
        <h2 className="text-glossy-xl font-semibold">Slider</h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A reusable, multi-thumb control from the Glossy UI package.
        </p>
      </div>
      <div className="grid max-w-xl gap-glossy-6">
        <Slider aria-label="Consumer volume" defaultValue={[45]} />
        <Slider
          defaultValue={[20, 80]}
          minStepsBetweenThumbs={5}
          thumbLabels={["Lower bound", "Upper bound"]}
        />
      </div>
    </section>
  );
}
