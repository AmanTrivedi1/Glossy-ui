import { Tabs, TabsContent, TabsList, TabsTrigger } from "@glossy-ui/react";

export function TabsDisabled() {
  return (
    <Tabs className="w-full max-w-md" defaultValue="account">
      <TabsList aria-label="Workspace sections">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger disabled value="usage">
          Usage
        </TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent className="py-glossy-3" value="account">
        Manage workspace members and account details.
      </TabsContent>
      <TabsContent className="py-glossy-3" value="usage">
        Usage reporting is not available on this plan.
      </TabsContent>
      <TabsContent className="py-glossy-3" value="billing">
        Review invoices and payment methods.
      </TabsContent>
    </Tabs>
  );
}
