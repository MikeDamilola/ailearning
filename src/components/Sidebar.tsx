import {
  BarChart3,
  ChevronDown,
  ChevronLeft,
  CircleDollarSign,
  CirclePercent,
  FileText,
  LayoutDashboard,
  Package,
  Receipt,
  Settings,
  ShoppingCart,
  Store,
  Users,
} from "lucide-react";
import { financeSubItems, navItems } from "../data/dashboard";

const icons = {
  Dashboard: LayoutDashboard,
  Orders: ShoppingCart,
  Products: Package,
  Customers: Users,
  Content: FileText,
  "Online Store": Store,
  Finances: CircleDollarSign,
  Analytics: BarChart3,
  Discounts: CirclePercent,
};

export function Sidebar() {
  return (
    <aside className="h-screen w-[200px] shrink-0 border-r border-slate-200 bg-white p-4">
      <div className="flex h-full flex-col">
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="rounded-md bg-blue-100 p-1.5 text-blue-600">
                <Store size={16} />
              </div>
              <span className="text-sm font-semibold">Shopeers</span>
            </div>
            <button className="text-slate-400">
              <ChevronLeft size={16} />
            </button>
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = icons[item.label as keyof typeof icons];
              return (
                <div key={item.label}>
                  <button
                    className={`flex w-full items-center justify-between rounded-md px-2 py-2 text-sm ${
                      item.active
                        ? "border-l-2 border-blue-500 bg-blue-50 text-blue-600"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {Icon ? <Icon size={16} /> : null}
                      {item.label}
                    </span>
                    <span className="flex items-center gap-1">
                      {item.badge ? (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">{item.badge}</span>
                      ) : null}
                      {item.expandable ? <ChevronDown size={14} /> : null}
                    </span>
                  </button>
                  {item.expandable ? (
                    <div className="ml-7 mt-1 space-y-1">
                      {financeSubItems.map((sub) => (
                        <div key={sub} className="text-xs text-slate-500">
                          {sub}
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>
        </div>
        <button className="mt-auto flex items-center gap-2 rounded-md px-2 py-2 text-sm text-slate-600 hover:bg-slate-50">
          <Settings size={16} />
          Settings
        </button>
      </div>
    </aside>
  );
}
