import { Separator } from "@glossy-ui/react";

export function SeparatorHorizontal() {
  return (
    <div className="w-full max-w-md space-y-glossy-4">
      <div>
        <p className="text-glossy-sm font-medium">Workspace</p>
        <p className="mt-glossy-1 text-glossy-xs text-glossy-foreground/70">
          Manage your shared projects.
        </p>
      </div>
      <Separator orientation="horizontal" />
      <div>
        <p className="text-glossy-sm font-medium">Preferences</p>
        <p className="mt-glossy-1 text-glossy-xs text-glossy-foreground/70">
          Customize your workspace experience.
        </p>
      </div>
    </div>
  );
}
