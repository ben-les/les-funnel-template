import type { Breakdown } from "@/lib/dashboard";

// A simple horizontal bar list, e.g. "facebook ▓▓▓▓▓ 12".
export default function BreakdownList({ rows }: { rows: Breakdown[] }) {
  if (rows.length === 0) {
    return <p className="text-sm text-slate-500">No data yet.</p>;
  }
  const max = Math.max(...rows.map((r) => r.count));
  return (
    <ul className="space-y-2">
      {rows.map((row) => (
        <li key={row.key}>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-700">{row.key}</span>
            <span className="font-semibold text-slate-900">{row.count}</span>
          </div>
          <div className="mt-1 h-2 w-full rounded-full bg-slate-100">
            <div
              className="h-2 rounded-full bg-indigo-500"
              style={{ width: `${(row.count / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
