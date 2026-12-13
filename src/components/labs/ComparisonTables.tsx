export function ComparisonTables({
  caption,
  rows,
}: {
  caption: string;
  rows: { title: string; fields: { label: string; value: string }[] }[];
}) {
  return (
    <div className="mt-8 hidden gap-px bg-line sm:grid sm:grid-cols-2">
      {rows.map((row) => (
        <table
          key={row.title}
          className="w-full border-collapse bg-paper text-left text-sm"
        >
          <caption className="sr-only">{caption}</caption>
          <tbody>
            <tr>
              <th scope="row" className="p-5 align-top font-medium">
                {row.title}
              </th>
              <td className="p-5">
                <dl className="space-y-2">
                  {row.fields.map((field) => (
                    <div
                      key={field.label}
                      className="flex justify-between gap-4"
                    >
                      <dt className="text-muted">{field.label}</dt>
                      <dd className="text-right">{field.value}</dd>
                    </div>
                  ))}
                </dl>
              </td>
            </tr>
          </tbody>
        </table>
      ))}
    </div>
  );
}
