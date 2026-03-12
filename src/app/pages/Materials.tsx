import { motion } from "motion/react";
import { Package, TrendingDown, TrendingUp, AlertCircle, Truck, Archive } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const materials = [
  {
    id: 1,
    name: "Cement (Portland)",
    category: "Binding Materials",
    quantity: 850,
    unit: "tons",
    reorderLevel: 200,
    supplier: "BuildCo Supplies",
    lastOrder: "2026-03-08",
    status: "adequate",
    cost: 125000,
  },
  {
    id: 2,
    name: "Steel Reinforcement Bars",
    category: "Structural",
    quantity: 145,
    unit: "tons",
    reorderLevel: 100,
    supplier: "SteelMax Industries",
    lastOrder: "2026-03-05",
    status: "low",
    cost: 289000,
  },
  {
    id: 3,
    name: "Concrete Blocks",
    category: "Masonry",
    quantity: 12500,
    unit: "units",
    reorderLevel: 5000,
    supplier: "BlockMaster Ltd",
    lastOrder: "2026-03-09",
    status: "adequate",
    cost: 87500,
  },
  {
    id: 4,
    name: "Electrical Cables",
    category: "MEP",
    quantity: 2800,
    unit: "meters",
    reorderLevel: 1000,
    supplier: "ElectroSupply Co",
    lastOrder: "2026-03-10",
    status: "adequate",
    cost: 45600,
  },
  {
    id: 5,
    name: "Plywood Sheets",
    category: "Formwork",
    quantity: 180,
    unit: "sheets",
    reorderLevel: 150,
    supplier: "WoodWorks Inc",
    lastOrder: "2026-03-07",
    status: "low",
    cost: 21600,
  },
  {
    id: 6,
    name: "Paint (Exterior)",
    category: "Finishing",
    quantity: 420,
    unit: "gallons",
    reorderLevel: 200,
    supplier: "ColorPro Paints",
    lastOrder: "2026-03-06",
    status: "adequate",
    cost: 16800,
  },
];

const inventoryTrend = [
  { month: "Jan", cement: 950, steel: 200, blocks: 15000 },
  { month: "Feb", cement: 900, steel: 180, blocks: 14000 },
  { month: "Mar", cement: 850, steel: 145, blocks: 12500 },
];

const categories = [
  { name: "Binding Materials", items: 12, value: 42, color: "blue" },
  { name: "Structural", items: 8, value: 28, color: "purple" },
  { name: "MEP", items: 15, value: 18, color: "orange" },
  { name: "Finishing", items: 10, value: 12, color: "green" },
];

export function Materials() {
  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Category Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((category, index) => {
          const colorClasses = {
            blue: "from-blue-500 to-blue-600",
            purple: "from-purple-500 to-purple-600",
            orange: "from-orange-500 to-orange-600",
            green: "from-green-500 to-green-600",
          };

          return (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className={`bg-gradient-to-r ${colorClasses[category.color]} p-3 rounded-lg inline-block mb-3`}>
                <Package className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">{category.name}</h3>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-slate-900">{category.items}</p>
                  <p className="text-xs text-slate-500">Items</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-slate-900">{category.value}%</p>
                  <p className="text-xs text-slate-500">Of Total</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Inventory Trend Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-bold text-slate-900 mb-4">Inventory Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={inventoryTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="month" stroke="#64748B" />
            <YAxis stroke="#64748B" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1E293B",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
            <Legend />
            <Bar dataKey="cement" fill="#3B82F6" name="Cement (tons)" radius={[8, 8, 0, 0]} />
            <Bar dataKey="steel" fill="#8B5CF6" name="Steel (tons)" radius={[8, 8, 0, 0]} />
            <Bar dataKey="blocks" fill="#F97316" name="Blocks (100s)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Materials Inventory Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900">Material Inventory</h3>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
            <Truck className="w-4 h-4" />
            New Order
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Material</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Category</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Quantity</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Supplier</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Last Order</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Cost</th>
              </tr>
            </thead>
            <tbody>
              {materials.map((material, index) => (
                <motion.tr
                  key={material.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-slate-100 p-2 rounded-lg">
                        <Archive className="w-5 h-5 text-slate-600" />
                      </div>
                      <span className="font-semibold text-slate-900">{material.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600">{material.category}</td>
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-semibold text-slate-900">
                        {material.quantity.toLocaleString()}
                      </p>
                      <p className="text-xs text-slate-500">{material.unit}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    {material.status === "low" ? (
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-red-500" />
                        <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                          Low Stock
                        </span>
                      </div>
                    ) : (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        Adequate
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600">{material.supplier}</td>
                  <td className="py-4 px-4 text-sm text-slate-600">
                    {new Date(material.lastOrder).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-4 text-right font-semibold text-slate-900">
                    ${material.cost.toLocaleString()}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Low Stock Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="w-6 h-6 text-red-600" />
          <h3 className="text-lg font-bold text-slate-900">Low Stock Alerts</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {materials
            .filter((m) => m.status === "low")
            .map((material) => (
              <div key={material.id} className="bg-white rounded-lg p-4 shadow">
                <p className="font-semibold text-slate-900 mb-1">{material.name}</p>
                <p className="text-sm text-slate-600 mb-2">
                  Current: {material.quantity} {material.unit} | Reorder at: {material.reorderLevel} {material.unit}
                </p>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  Reorder Now →
                </button>
              </div>
            ))}
        </div>
      </motion.div>
    </div>
  );
}
