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

export function DialogTitleDescription() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button">View details</Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Workspace details</DialogTitle>
            <DialogDescription>
              A summary of the workspace and its current access settings.
            </DialogDescription>
          </DialogHeader>
          <p className="text-glossy-sm leading-relaxed text-glossy-foreground/75">
            Only invited members can access this workspace. You can update
            permissions at any time.
          </p>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
