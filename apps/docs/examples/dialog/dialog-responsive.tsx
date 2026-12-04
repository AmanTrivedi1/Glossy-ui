import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@glossy-ui/react";

export function DialogResponsive() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="glass">
          Open responsive dialog
        </Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent size="lg">
          <DialogHeader>
            <DialogTitle>Responsive sizing</DialogTitle>
            <DialogDescription>
              This dialog uses a maximum width and viewport-aware height. On
              narrow screens it keeps safe margins and scrolls internally.
            </DialogDescription>
          </DialogHeader>
          <p className="text-glossy-sm leading-relaxed text-glossy-foreground/75">
            Resize the browser to see the surface adapt to the available space.
          </p>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
