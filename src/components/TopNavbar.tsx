import { Bell, MoonStar, Search } from "lucide-react";

export function TopNavbar() {
  return (
    <header className="border-b border-slate-200 bg-white px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-lg">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-16 text-sm outline-none ring-blue-300 focus:ring"
            placeholder="Search anything..."
          />
          <span className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-xs text-slate-500">
            ⌘K
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-slate-500">
            <MoonStar size={18} />
          </button>
          <button className="text-slate-500">
            <Bell size={18} />
          </button>
          <div className="h-8 w-8 rounded-full bg-slate-300" />
        </div>
      </div>
    </header>
  );
}
