import { Tabs, TabsContent, TabsList, TabsTrigger } from "@glossy-ui/react";

export function TabsLine() {
  return (
    <Tabs className="w-full max-w-md" defaultValue="account">
      <TabsList aria-label="Settings sections" variant="line">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent className="py-glossy-3" value="account">
        Manage your name and contact details.
      </TabsContent>
      <TabsContent className="py-glossy-3" value="security">
        Update your password and sign-in preferences.
      </TabsContent>
      <TabsContent className="py-glossy-3" value="billing">
        Review your plan and billing history.
      </TabsContent>
    </Tabs>
  );
}
