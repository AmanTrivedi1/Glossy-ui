import {
  Button,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@glossy-ui/react";

export function SheetBasic() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button type="button" variant="glass">
          Open settings
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Account settings</SheetTitle>
          <SheetDescription>
            Manage the preferences for your Glossy UI account.
          </SheetDescription>
        </SheetHeader>
        <div className="rounded-glossy-lg border border-glossy-border bg-glossy-surface/60 p-glossy-4 text-glossy-sm">
          Your profile and notification preferences will appear here.
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button type="button">Done</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
