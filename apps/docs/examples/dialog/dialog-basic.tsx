import {
  Button,
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@glossy-ui/react";

export function DialogBasic() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="glass">
          Open dialog
        </Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>Welcome</DialogTitle>
          <p className="text-glossy-sm text-glossy-foreground/75">
            This is a focused dialog surface. Press Escape or use the close
            button to dismiss it.
          </p>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
