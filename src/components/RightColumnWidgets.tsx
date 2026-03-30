import { ArrowUpRight } from "lucide-react";
import { trafficChannels } from "../data/dashboard";

export function RightColumnWidgets() {
  return (
    <div className="space-y-4">
      <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-medium text-slate-600">Conversion Rate</h3>
        <div className="mt-3 flex items-center gap-2">
          <p className="text-3xl font-semibold">3.24%</p>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-600">
            <ArrowUpRight size={12} />
            0.8%
          </span>
        </div>
        <p className="mt-2 text-xs text-slate-400">vs. 2.44% last period</p>
      </article>

      <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-sm font-medium text-slate-600">Traffic Channels</h3>
        <div className="space-y-3">
          {trafficChannels.map((channel) => (
            <div key={channel.name}>
              <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
                <span>{channel.name}</span>
                <span>{channel.value}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 rounded-full bg-blue-500" style={{ width: `${channel.value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
