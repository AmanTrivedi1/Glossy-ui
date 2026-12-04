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

const terms = [
  "Your account remains under your control.",
  "You can change these preferences later.",
  "Some settings may take a few minutes to apply.",
  "Changes are recorded in your account activity.",
  "Workspace administrators may manage shared settings.",
  "Notifications can be paused at any time.",
  "Your saved preferences are used across your devices.",
  "Contact support if you need help with your account.",
];

export function DialogStickyFooter() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="glass">
          Review preferences
        </Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Preference details</DialogTitle>
            <DialogDescription>
              Review the information before continuing.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-glossy-4 text-glossy-sm leading-relaxed text-glossy-foreground/75">
            {terms.map((term) => (
              <p key={term}>{term}</p>
            ))}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button">Done</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
