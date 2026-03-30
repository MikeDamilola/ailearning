import { bestSellingProducts } from "../data/dashboard";

export function BestSellingProductsCard() {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-medium text-slate-600">Best Selling Products</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase text-slate-400">
            <tr>
              <th className="pb-2 font-medium">Product</th>
              <th className="pb-2 font-medium">Category</th>
              <th className="pb-2 font-medium">Sold</th>
              <th className="pb-2 font-medium">Revenue</th>
              <th className="pb-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {bestSellingProducts.map((product) => (
              <tr key={product.name} className="border-t border-slate-100">
                <td className="py-3 font-medium text-slate-700">{product.name}</td>
                <td className="py-3 text-slate-500">{product.category}</td>
                <td className="py-3 text-slate-600">{product.sold}</td>
                <td className="py-3 text-slate-600">{product.revenue}</td>
                <td className="py-3">
                  <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-600">{product.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
