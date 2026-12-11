import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentTitle,
} from "../components/ui/attachment";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";

export function SourceInstallDemo() {
  return (
    <Card variant="glass">
      <CardHeader>
        <CardTitle>Source-installed components</CardTitle>
        <CardDescription>
          Button, Card, and Attachment are local files installed by the Glossy
          UI CLI. Attachment also uses its declared Radix dependency.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button type="button">Installed Button</Button>
        <Attachment className="mt-4">
          <AttachmentContent>
            <AttachmentTitle>Project-notes.pdf</AttachmentTitle>
            <AttachmentDescription>PDF document · 2.4 MB</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction type="button">Open</AttachmentAction>
          </AttachmentActions>
        </Attachment>
      </CardContent>
    </Card>
  );
}
