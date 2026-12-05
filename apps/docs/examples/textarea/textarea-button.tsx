import { Button, Field, FieldLabel, Textarea } from "@glossy-ui/react";

export function TextareaButton() {
  return (
    <form className="grid w-full max-w-md gap-glossy-3">
      <Field>
        <FieldLabel htmlFor="textarea-button-comment">Add a comment</FieldLabel>
        <Textarea
          id="textarea-button-comment"
          name="comment"
          placeholder="Write a thoughtful comment..."
          rows={4}
        />
      </Field>
      <div className="flex justify-end">
        <Button type="submit">Post comment</Button>
      </div>
    </form>
  );
}
