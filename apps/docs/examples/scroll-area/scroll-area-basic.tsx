import {
  ScrollArea,
  ScrollAreaViewport,
  ScrollBar,
  Separator,
} from "@glossy-ui/react";

const releaseTags = [
  "v1.2.0-beta.50",
  "v1.2.0-beta.49",
  "v1.2.0-beta.48",
  "v1.2.0-beta.47",
  "v1.2.0-beta.46",
  "v1.2.0-beta.45",
  "v1.2.0-beta.44",
  "v1.2.0-beta.43",
  "v1.2.0-beta.42",
  "v1.2.0-beta.41",
];

export function ScrollAreaBasic() {
  return (
    <ScrollArea className="h-72 w-52 rounded-glossy-lg border border-glossy-border bg-glossy-surface">
      <ScrollAreaViewport
        aria-label="Recent release tags"
        className="p-glossy-3"
      >
        <h4 className="mb-glossy-2 text-glossy-sm font-semibold">Tags</h4>
        <div className="grid">
          {releaseTags.map((tag, index) => (
            <div key={tag}>
              <p className="py-glossy-2 text-glossy-sm">{tag}</p>
              {index < releaseTags.length - 1 ? <Separator /> : null}
            </div>
          ))}
        </div>
      </ScrollAreaViewport>
      <ScrollBar />
    </ScrollArea>
  );
}
