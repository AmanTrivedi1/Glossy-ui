import { Tabs, TabsContent, TabsList, TabsTrigger } from "@glossy-ui/react";

export function TabsVertical() {
  return (
    <Tabs
      className="w-full max-w-xl"
      defaultValue="profile"
      orientation="vertical"
    >
      <TabsList aria-label="Account settings">
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="preferences">Preferences</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent
        className="flex-1 rounded-glossy-lg border border-glossy-border bg-glossy-surface p-glossy-4"
        value="profile"
      >
        Update your public profile information.
      </TabsContent>
      <TabsContent
        className="flex-1 rounded-glossy-lg border border-glossy-border bg-glossy-surface p-glossy-4"
        value="preferences"
      >
        Choose your preferred language and appearance.
      </TabsContent>
      <TabsContent
        className="flex-1 rounded-glossy-lg border border-glossy-border bg-glossy-surface p-glossy-4"
        value="notifications"
      >
        Configure which updates you receive.
      </TabsContent>
    </Tabs>
  );
}
