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

export function DialogUncontrolled() {
  return (
    <Dialog defaultOpen={false}>
      <DialogTrigger asChild>
        <Button type="button" variant="glass">
          Open uncontrolled Dialog
        </Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Uncontrolled state</DialogTitle>
            <DialogDescription>
              The Dialog root manages its open state internally.
            </DialogDescription>
          </DialogHeader>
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
