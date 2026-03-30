import { BestSellingProductsCard } from "./components/BestSellingProductsCard";
import { CustomersCard } from "./components/CustomersCard";
import { RightColumnWidgets } from "./components/RightColumnWidgets";
import { Sidebar } from "./components/Sidebar";
import { StatCard } from "./components/StatCard";
import { TopNavbar } from "./components/TopNavbar";
import { TotalProfitCard } from "./components/TotalProfitCard";
import { stats } from "./data/dashboard";

function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="flex min-w-0 flex-1 flex-col">
        <TopNavbar />
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <StatCard key={item.title} item={item} />
            ))}
          </section>

          <section className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
            <div className="space-y-4 xl:col-span-8">
              <TotalProfitCard />
              <CustomersCard />
              <BestSellingProductsCard />
            </div>
            <div className="xl:col-span-4">
              <RightColumnWidgets />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
