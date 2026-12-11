import { CollapsibleDemo } from "./collapsible-demo";
import { CodeBlockDemo } from "./code-block-demo";
import { AccordionDemo } from "./accordion-demo";
import { AspectRatioDemo } from "./aspect-ratio-demo";
import { BadgeDemo } from "./badge-demo";
import { BreadcrumbDemo } from "./breadcrumb-demo";
import { ButtonGroupDemo } from "./button-group-demo";
import { CarouselDemo } from "./carousel-demo";
import { CheckboxDemo } from "./checkbox-demo";
import { AvatarDemo } from "./avatar-demo";
import { AttachmentDemo } from "./attachment-demo";
import { AlertDemo } from "./alert-demo";
import { DialogDemo } from "./dialog-demo";
import { EmptyDemo } from "./empty-demo";
import { HoverCardDemo } from "./hover-card-demo";
import { DropdownMenuDemo } from "./dropdown-menu-demo";
import { ContextMenuDemo } from "./context-menu-demo";
import { InputGroupDemo } from "./input-group-demo";
import { InputOTPDemo } from "./input-otp-demo";
import { ItemDemo } from "./item-demo";
import { KbdDemo } from "./kbd-demo";
import { LabelDemo } from "./label-demo";
import { LoadingDemo } from "./loading-demo";
import { MarkerDemo } from "./marker-demo";
import { MenubarDemo } from "./menubar-demo";
import { MessageDemo } from "./message-demo";
import { NavigationMenuDemo } from "./navigation-menu-demo";
import { PaginationDemo } from "./pagination-demo";
import { PopoverDemo } from "./popover-demo";
import { ProgressDemo } from "./progress-demo";
import { RadioGroupDemo } from "./radio-group-demo";
import { ScrollAreaDemo } from "./scroll-area-demo";
import { SelectDemo } from "./select-demo";
import { SidebarDemo } from "./sidebar-demo";
import { SliderDemo } from "./slider-demo";
import { SwitchDemo } from "./switch-demo";
import { TabsTextareaDemo } from "./tabs-textarea-demo";
import { ToggleDemo } from "./toggle-demo";
import { ToastDemo } from "./toast-demo";
import { TooltipDemo } from "./tooltip-demo";
import { SourceInstallDemo } from "./source-install-demo";

export default function Home() {
  return (
    <main className="min-h-screen bg-glossy-background px-glossy-4 py-glossy-12 font-glossy-sans text-glossy-foreground sm:px-glossy-8">
      <section className="mx-auto flex w-full max-w-3xl flex-col gap-glossy-8">
        <header className="grid gap-glossy-3">
          <p className="text-glossy-xs font-semibold uppercase tracking-[0.16em] text-glossy-primary">
            Glossy UI consumer example
          </p>
          <h1 className="text-glossy-3xl font-semibold tracking-tight">
            Component integrations
          </h1>
          <p className="max-w-2xl text-glossy-base text-glossy-foreground/70">
            Most examples use the workspace package; the source-install
            section uses editable files added by the CLI.
          </p>
        </header>
        <SourceInstallDemo />
        <DialogDemo />
        <AlertDemo />
        <AccordionDemo />
        <AspectRatioDemo />
        <BadgeDemo />
        <BreadcrumbDemo />
        <CodeBlockDemo />
        <ButtonGroupDemo />
        <CarouselDemo />
        <CheckboxDemo />
        <AttachmentDemo />
        <AvatarDemo />
        <HoverCardDemo />
        <EmptyDemo />
        <PaginationDemo />
        <PopoverDemo />
        <ProgressDemo />
        <RadioGroupDemo />
        <ScrollAreaDemo />
        <SelectDemo />
        <LoadingDemo />
        <TabsTextareaDemo />
        <ToggleDemo />
        <ToastDemo />
        <InputGroupDemo />
        <InputOTPDemo />
        <ItemDemo />
        <KbdDemo />
        <LabelDemo />
        <MarkerDemo />
        <MenubarDemo />
        <MessageDemo />
        <NavigationMenuDemo />
        <DropdownMenuDemo />
        <ContextMenuDemo />
        <CollapsibleDemo />
        <TooltipDemo />
        <SliderDemo />
        <SwitchDemo />
        <SidebarDemo />
      </section>
    </main>
  );
}
