import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@glossy-ui/react";

const sections = Array.from({ length: 10 }, (_, index) => index + 1);

export function DialogScrollable() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button">Read release notes</Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent size="lg">
          <DialogHeader>
            <DialogTitle>Release notes</DialogTitle>
            <DialogDescription>
              Long content scrolls within the dialog while its header and
              footer stay available.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-glossy-4 text-glossy-sm leading-relaxed">
            {sections.map((section) => (
              <p key={section}>
                Version {section}.0 includes performance improvements,
                accessibility refinements, and updates to the shared component
                foundation.
              </p>
            ))}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="glass">
                Close
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
