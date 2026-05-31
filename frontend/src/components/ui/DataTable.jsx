export default function DataTable({ columns, data, onRowClick, loading = false, keyField = 'id' }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="skeleton h-14 rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto -mx-2">
      <table className="w-full min-w-[600px]">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="sticky top-0 z-10 px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)] bg-[var(--color-bg)]"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={row[keyField] || idx}
              onClick={() => onRowClick?.(row)}
              className={`
                group transition-colors duration-150
                ${onRowClick ? 'cursor-pointer hover:bg-teal/5' : ''}
              `}
            >
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-4 text-sm">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
