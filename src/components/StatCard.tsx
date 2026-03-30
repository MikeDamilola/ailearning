import { ArrowDown, ArrowUp, MousePointerClick, ShoppingBag, Users, View } from "lucide-react";
import type { StatItem } from "../data/dashboard";

const iconMap = {
  "Page Views": View,
  Visitors: Users,
  Click: MousePointerClick,
  Orders: ShoppingBag,
};

export function StatCard({ item }: { item: StatItem }) {
  const Icon = iconMap[item.title as keyof typeof iconMap] ?? View;
  const isUp = item.trend === "up";

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm text-slate-500">{item.title}</h3>
        <Icon size={16} className="text-slate-400" />
      </div>
      <div className="mb-2 text-2xl font-semibold">{item.value}</div>
      <div className="mb-2 flex items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
            isUp ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
          }`}
        >
          {isUp ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
          {item.change}
        </span>
      </div>
      <p className="text-xs text-slate-400">{item.subtitle}</p>
    </article>
  );
}
