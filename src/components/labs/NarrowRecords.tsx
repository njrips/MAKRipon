export function NarrowRecords({
  rows,
}: {
  rows: { title: string; fields: { label: string; value: string }[] }[];
}) {
  return (
    <ol className="mt-8 divide-y divide-line border-y border-line sm:hidden">
      {rows.map((row) => (
        <li key={row.title} className="py-4">
          <p className="font-medium">{row.title}</p>
          <dl className="mt-3 space-y-2 text-sm">
            {row.fields.map((field) => (
              <div key={field.label} className="flex justify-between gap-4">
                <dt className="text-muted">{field.label}</dt>
                <dd className="text-right">{field.value}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ol>
  );
}
