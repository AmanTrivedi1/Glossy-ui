import { Spinner } from "@glossy-ui/react";

const sizes = [
  { className: "size-4", label: "Small" },
  { className: "size-6", label: "Medium" },
  { className: "size-8", label: "Large" },
];

export function SpinnerSizes() {
  return (
    <div className="flex items-center gap-glossy-6">
      {sizes.map(({ className, label }) => (
        <div className="grid justify-items-center gap-glossy-2" key={label}>
          <Spinner aria-hidden="true" className={className} />
          <span className="text-glossy-xs text-glossy-foreground/70">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
