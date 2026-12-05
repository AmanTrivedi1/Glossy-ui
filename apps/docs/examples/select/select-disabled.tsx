import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@glossy-ui/react";

export function SelectDisabled() {
  return (
    <div className="grid w-full max-w-xs gap-glossy-4">
      <Select disabled>
        <SelectTrigger aria-label="Select a fruit">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectContent>
      </Select>
      <Select defaultValue="apple">
        <SelectTrigger aria-label="Choose a fruit">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem disabled value="banana">
            Banana (unavailable)
          </SelectItem>
          <SelectItem value="pear">Pear</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
