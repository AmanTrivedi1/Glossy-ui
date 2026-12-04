import {
  Card,
  CardContent,
  Field,
  FieldDescription,
  FieldLabel,
  Switch,
} from "@glossy-ui/react";

export function SwitchCardChoice() {
  return (
    <Card className="w-full max-w-md" variant="glass">
      <CardContent className="flex items-center justify-between gap-glossy-4">
        <Field className="min-w-0">
          <FieldLabel htmlFor="switch-card-choice">
            Product announcements
          </FieldLabel>
          <FieldDescription id="switch-card-choice-description">
            Receive occasional news about new releases.
          </FieldDescription>
        </Field>
        <Switch
          aria-describedby="switch-card-choice-description"
          id="switch-card-choice"
        />
      </CardContent>
    </Card>
  );
}
