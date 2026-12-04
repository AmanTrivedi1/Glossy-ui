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

export function DialogRtl() {
  return (
    <div dir="rtl">
      <Dialog>
        <DialogTrigger asChild>
          <Button type="button" variant="glass">
            فتح نافذة حوار
          </Button>
        </DialogTrigger>
        <DialogPortal>
          <DialogOverlay />
          <DialogContent dir="rtl">
            <DialogHeader>
              <DialogTitle>إعدادات الحساب</DialogTitle>
              <DialogDescription>
                يمكنك تحديث تفضيلات حسابك هنا.
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </div>
  );
}
