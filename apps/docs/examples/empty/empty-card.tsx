import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Empty,
  EmptyActions,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@glossy-ui/react";
import { Button } from "@glossy-ui/react";

export function EmptyCard() {
  return (
    <Card className="w-full max-w-xl">
      <CardHeader>
        <CardTitle>Team members</CardTitle>
        <CardDescription>People who can access this workspace.</CardDescription>
      </CardHeader>
      <CardContent>
        <Empty aria-labelledby="empty-card-title">
          <EmptyHeader>
            <EmptyTitle id="empty-card-title">No members added</EmptyTitle>
            <EmptyDescription>
              Invite teammates to collaborate in this workspace.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyActions>
            <Button type="button" size="sm">Invite a teammate</Button>
          </EmptyActions>
        </Empty>
      </CardContent>
    </Card>
  );
}
