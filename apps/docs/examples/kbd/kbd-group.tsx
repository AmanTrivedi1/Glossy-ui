import { Kbd, KbdGroup } from "@glossy-ui/react";

const shortcuts = [
  {
    keys: ["Ctrl", "B"],
    label: "Bold text",
  },
  {
    keys: ["Ctrl", "K"],
    label: "Open command palette",
  },
];

export function KbdGroupExample() {
  return (
    <div className="grid gap-glossy-4">
      {shortcuts.map(({ keys, label }) => (
        <div
          className="flex flex-wrap items-center justify-between gap-glossy-4"
          key={label}
        >
          <span className="text-glossy-sm">{label}</span>
          <KbdGroup aria-label={`${label} shortcut`} role="group">
            {keys.map((key, index) => (
              <span className="contents" key={key}>
                {index > 0 ? (
                  <span aria-hidden="true" className="text-glossy-foreground/60">
                    +
                  </span>
                ) : null}
                <Kbd>{key}</Kbd>
              </span>
            ))}
          </KbdGroup>
        </div>
      ))}
    </div>
  );
}
