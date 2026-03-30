import { ArrowUp } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { profitData } from "../data/dashboard";

export function TotalProfitCard() {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-sm text-slate-500">Total Profit</h3>
      <div className="mb-4 mt-2 flex items-center gap-3">
        <p className="text-3xl font-semibold">$446.7K</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-600">
          <ArrowUp size={12} />
          24.4% vs. last period
        </span>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={profitData}>
            <XAxis dataKey="date" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={35} />
            <Tooltip
              contentStyle={{ borderRadius: "0.75rem", borderColor: "#e2e8f0" }}
              formatter={(value: number, key: string) => [
                `$${value.toLocaleString()}`,
                key === "thisMonth" ? "Current Month" : "Last Month",
              ]}
            />
            <Line type="monotone" dataKey="thisMonth" stroke="#2563eb" strokeWidth={3} dot={false} />
            <Line
              type="monotone"
              dataKey="lastMonth"
              stroke="#94a3b8"
              strokeWidth={2}
              dot={false}
              strokeDasharray="6 6"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}
