import { Separator } from "@glossy-ui/react";

export function SeparatorContent() {
  return (
    <div className="w-full max-w-md">
      <section className="py-glossy-3">
        <h3 className="text-glossy-sm font-medium">Personal information</h3>
        <p className="mt-glossy-1 text-glossy-xs text-glossy-foreground/70">
          Your name and contact details.
        </p>
      </section>
      <Separator />
      <section className="py-glossy-3">
        <h3 className="text-glossy-sm font-medium">Notifications</h3>
        <p className="mt-glossy-1 text-glossy-xs text-glossy-foreground/70">
          Choose which updates you receive.
        </p>
      </section>
      <Separator />
      <section className="py-glossy-3">
        <h3 className="text-glossy-sm font-medium">Privacy</h3>
        <p className="mt-glossy-1 text-glossy-xs text-glossy-foreground/70">
          Control how your profile is shared.
        </p>
      </section>
    </div>
  );
}
