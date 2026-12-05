import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@glossy-ui/react";

export function SelectGroups() {
  return (
    <Select defaultValue="apple">
      <SelectTrigger aria-label="Choose a fruit">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fresh fruit</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Seasonal fruit</SelectLabel>
          <SelectItem value="pear">Pear</SelectItem>
          <SelectItem value="plum">Plum</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
