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

export function DialogNested() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button">Open parent dialog</Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Parent dialog</DialogTitle>
            <DialogDescription>
              Open another dialog to review a detail.
            </DialogDescription>
          </DialogHeader>
          <Dialog>
            <DialogTrigger asChild>
              <Button type="button" variant="glass">
                Open nested dialog
              </Button>
            </DialogTrigger>
            <DialogPortal>
              <DialogOverlay />
              <DialogContent size="sm">
                <DialogHeader>
                  <DialogTitle>Nested dialog</DialogTitle>
                  <DialogDescription>
                    Close this layer to return to the parent.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button">Return to parent</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </DialogPortal>
          </Dialog>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
