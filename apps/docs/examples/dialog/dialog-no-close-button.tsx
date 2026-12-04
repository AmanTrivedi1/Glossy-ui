import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@glossy-ui/react";

export function DialogWithoutCloseButton() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button">Open notice</Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent
          aria-describedby={undefined}
          aria-label="Important notice"
          showCloseButton={false}
        >
          <DialogHeader>
            <DialogTitle className="sr-only">Important notice</DialogTitle>
          </DialogHeader>
          <p className="text-glossy-sm leading-relaxed">
            This dialog has no close button. Press Escape or click outside to
            dismiss it.
          </p>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
