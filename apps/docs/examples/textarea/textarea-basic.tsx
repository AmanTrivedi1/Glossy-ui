import { Textarea } from "@glossy-ui/react";

export function TextareaBasic() {
  return (
    <Textarea
      aria-label="Message"
      className="max-w-md"
      name="message"
      placeholder="Write your message here..."
      rows={4}
    />
  );
}
