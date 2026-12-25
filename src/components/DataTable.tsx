type Props = {
  columns: string[];
  rows: string[][];
  numericFrom?: number;
};

export function DataTable({ columns, rows, numericFrom = 1 }: Props) {
  return (
    <div className="ltr overflow-x-auto rounded-lg border border-[var(--line)]">
      <table className="min-w-full border-collapse text-left text-[13px]">
        <thead className="bg-[var(--bg-muted)]">
          <tr>
            {columns.map((col, i) => (
              <th
                key={col}
                className={`whitespace-nowrap border-b border-[var(--line)] px-3 py-2.5 font-medium text-[var(--ink-soft)] ${
                  i >= numericFrom ? "text-right" : "text-left"
                }`}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="odd:bg-[var(--bg-elev)] even:bg-[var(--bg)]">
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={`whitespace-nowrap border-b border-[var(--line)] px-3 py-2 text-[var(--ink)] ${
                    c >= numericFrom ? "mono text-right" : "font-medium"
                  } ${r === rows.length - 1 && row[0] === "Total" ? "font-semibold" : ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
