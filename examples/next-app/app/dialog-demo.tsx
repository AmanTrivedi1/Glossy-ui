"use client";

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

export function DialogDemo() {
  return (
    <section className="grid gap-glossy-4">
      <div className="grid gap-glossy-1">
        <h2 className="text-glossy-xl font-semibold">Dialog</h2>
        <p className="text-glossy-sm text-glossy-foreground/70">
          A reusable modal from the public Glossy UI package entry point.
        </p>
      </div>
      <Dialog>
        <DialogTrigger asChild>
          <Button className="w-fit" type="button" variant="glass">
            Edit profile
          </Button>
        </DialogTrigger>
        <DialogPortal>
          <DialogOverlay />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Update the name associated with your account.
              </DialogDescription>
            </DialogHeader>
            <form className="grid gap-glossy-4">
              <Field>
                <FieldLabel htmlFor="consumer-profile-name">Name</FieldLabel>
                <Input
                  autoComplete="name"
                  defaultValue="Alex Morgan"
                  id="consumer-profile-name"
                  name="name"
                />
              </Field>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="glass">
                    Cancel
                  </Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button type="button">Save changes</Button>
                </DialogClose>
              </DialogFooter>
            </form>
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </section>
  );
}
