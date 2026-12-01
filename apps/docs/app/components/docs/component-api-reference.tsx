export type ComponentApiRow = {
  defaultValue?: string;
  description: string;
  name: string;
  type: string;
};

export function ComponentApiReference({
  rows,
}: {
  rows: ComponentApiRow[];
}) {
  return (
    <div className="max-w-full overflow-x-auto rounded-glossy-lg border border-glossy-border">
      <table className="w-full min-w-[42rem] border-collapse text-left text-glossy-sm">
        <thead className="bg-glossy-surface-raised text-glossy-xs text-glossy-foreground/65">
          <tr>
            <th className="px-glossy-4 py-glossy-3 font-medium" scope="col">
              Prop
            </th>
            <th className="px-glossy-4 py-glossy-3 font-medium" scope="col">
              Type
            </th>
            <th className="px-glossy-4 py-glossy-3 font-medium" scope="col">
              Default
            </th>
            <th className="px-glossy-4 py-glossy-3 font-medium" scope="col">
              Description
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-glossy-border">
          {rows.map((row) => (
            <tr key={row.name}>
              <th
                className="px-glossy-4 py-glossy-3 align-top font-medium"
                scope="row"
              >
                <code className="font-mono text-glossy-xs">{row.name}</code>
              </th>
              <td className="px-glossy-4 py-glossy-3 align-top text-glossy-foreground/75">
                <code className="font-mono text-glossy-xs">{row.type}</code>
              </td>
              <td className="px-glossy-4 py-glossy-3 align-top text-glossy-foreground/75">
                {row.defaultValue ? (
                  <code className="font-mono text-glossy-xs">
                    {row.defaultValue}
                  </code>
                ) : (
                  "—"
                )}
              </td>
              <td className="px-glossy-4 py-glossy-3 align-top text-glossy-foreground/75">
                {row.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
