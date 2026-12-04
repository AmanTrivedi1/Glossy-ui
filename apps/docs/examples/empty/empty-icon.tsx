import { Inbox } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@glossy-ui/react";

export function EmptyIcon() {
  return (
    <Empty aria-labelledby="empty-icon-title">
      <EmptyHeader>
        <EmptyMedia>
          <Inbox aria-hidden="true" className="size-8" />
        </EmptyMedia>
        <EmptyTitle id="empty-icon-title">Your inbox is clear</EmptyTitle>
        <EmptyDescription>
          New messages will show up here when they arrive.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
