"use client";

import { useState } from "react";
import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
} from "@glossy-ui/react";

type SelectPosition = "item-aligned" | "popper";

export function SelectAlignment() {
  const [alignItem, setAlignItem] = useState(true);
  const position: SelectPosition = alignItem ? "item-aligned" : "popper";

  return (
    <div className="grid w-full max-w-sm gap-glossy-4">
      <Field className="flex-row items-center justify-between">
        <FieldLabel htmlFor="select-align-item">
          Align selected item with trigger
        </FieldLabel>
        <Switch
          checked={alignItem}
          id="select-align-item"
          onCheckedChange={setAlignItem}
        />
      </Field>
      <Select defaultValue="banana">
        <SelectTrigger aria-label="Choose a fruit">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent position={position}>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="blueberry">Blueberry</SelectItem>
          <SelectItem value="grapes">Grapes</SelectItem>
          <SelectItem value="pineapple">Pineapple</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
