import { MoreHorizontal } from "lucide-react";
import { customerSegments } from "../data/dashboard";

export function CustomersCard() {
  const total = customerSegments.reduce((sum, item) => sum + item.count, 0);

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-medium text-slate-600">Customers</h3>
        <button className="text-slate-400">
          <MoreHorizontal size={16} />
        </button>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        {customerSegments.map((segment) => (
          <div key={segment.label} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
            <div className="mb-1 flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${segment.color}`} />
              <span className="text-xs text-slate-500">{segment.label}</span>
            </div>
            <p className="text-lg font-semibold">{segment.count.toLocaleString()}</p>
          </div>
        ))}
      </div>

      <div className="flex h-3 overflow-hidden rounded-full bg-slate-100">
        {customerSegments.map((segment) => (
          <div
            key={segment.label}
            className={segment.color}
            style={{ width: `${(segment.count / total) * 100}%` }}
            title={`${segment.label}: ${segment.count.toLocaleString()}`}
          />
        ))}
      </div>
    </article>
  );
}
