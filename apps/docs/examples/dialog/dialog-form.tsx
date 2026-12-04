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
  Field,
  FieldLabel,
  Input,
} from "@glossy-ui/react";

export function DialogForm() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="glass">
          Sign in
        </Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sign in</DialogTitle>
            <DialogDescription>
              Enter your account details to continue.
            </DialogDescription>
          </DialogHeader>
          <form className="grid gap-glossy-4">
            <Field>
              <FieldLabel htmlFor="dialog-email">Email address</FieldLabel>
              <Input
                autoComplete="email"
                id="dialog-email"
                name="email"
                required
                type="email"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="dialog-password">Password</FieldLabel>
              <Input
                autoComplete="current-password"
                id="dialog-password"
                name="password"
                required
                type="password"
              />
            </Field>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="glass">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit">Continue</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
