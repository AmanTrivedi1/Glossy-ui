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

const sizes = ["sm", "md", "lg", "xl", "full"] as const;

export function DialogSizes() {
  return (
    <div className="flex flex-wrap gap-glossy-3">
      {sizes.map((size) => (
        <Dialog key={size}>
          <DialogTrigger asChild>
            <Button type="button" size="sm" variant="glass">
              {size === "md" ? "default" : size}
            </Button>
          </DialogTrigger>
          <DialogPortal>
            <DialogOverlay />
            <DialogContent size={size}>
              <DialogHeader>
                <DialogTitle>{size} dialog</DialogTitle>
                <DialogDescription>
                  Choose a size that gives the content room without exceeding
                  the viewport.
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </DialogPortal>
        </Dialog>
      ))}
    </div>
  );
}
