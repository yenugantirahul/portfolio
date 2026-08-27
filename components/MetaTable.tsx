interface MetaTableProps {
  rows: { key: string; val: string }[];
}

export default function MetaTable({ rows }: MetaTableProps) {
  return (
    <div>
      <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--text-label)] block mb-3">
        Key details
      </span>
      {rows.map((row) => (
        <div
          key={row.key}
          className="flex gap-4 py-[7px] border-b border-[var(--border-subtle)] items-baseline last:border-b-0"
        >
          <span className="font-mono text-[12px] text-[var(--text-muted)] min-w-[90px] shrink-0 tracking-[0.02em]">
            {row.key}
          </span>
          <span className="font-mono text-[12px] text-[var(--text-secondary)]">
            {row.val}
          </span>
        </div>
      ))}
    </div>
  );
}
