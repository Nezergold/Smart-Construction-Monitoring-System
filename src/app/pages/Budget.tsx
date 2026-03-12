import { motion } from "motion/react";
import { DollarSign, TrendingUp, TrendingDown, AlertCircle, PieChart as PieChartIcon } from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const budgetOverview = [
  { title: "Total Budget", value: "$15.5M", change: "+0%", trend: "neutral", icon: DollarSign, color: "blue" },
  { title: "Spent to Date", value: "$11.2M", change: "+18%", trend: "up", icon: TrendingUp, color: "green" },
  { title: "Remaining", value: "$4.3M", change: "-18%", trend: "down", icon: TrendingDown, color: "orange" },
  {
    title: "Budget Utilization",
    value: "72%",
    change: "+8%",
    trend: "up",
    icon: PieChartIcon,
    color: "purple",
  },
];

const monthlySpending = [
  { month: "Sep", planned: 800000, actual: 750000 },
  { month: "Oct", planned: 900000, actual: 920000 },
  { month: "Nov", planned: 950000, actual: 980000 },
  { month: "Dec", planned: 1000000, actual: 970000 },
  { month: "Jan", planned: 1100000, actual: 1150000 },
  { month: "Feb", planned: 1200000, actual: 1180000 },
  { month: "Mar", planned: 1250000, actual: 1200000 },
];

const categoryBudget = [
  { category: "Labor", allocated: 5500000, spent: 3850000, variance: -1650000 },
  { category: "Materials", allocated: 4500000, spent: 3200000, variance: -1300000 },
  { category: "Equipment", allocated: 3000000, spent: 2400000, variance: -600000 },
  { category: "Subcontractors", allocated: 1800000, spent: 1350000, variance: -450000 },
  { category: "Overhead", allocated: 700000, spent: 400000, variance: -300000 },
];

const projectBudgets = [
  { project: "Tower A Construction", budget: 5000000, spent: 3400000, variance: 1600000, status: "on-track" },
  { project: "Foundation Work B", budget: 2500000, spent: 1050000, variance: 1450000, status: "under" },
  { project: "Interior Finishing C", budget: 1800000, spent: 1530000, variance: 270000, status: "on-track" },
  {
    project: "Electrical Installation D",
    budget: 3200000,
    spent: 2100000,
    variance: 1100000,
    status: "over",
  },
];

const cashFlow = [
  { month: "Sep", inflow: 2000000, outflow: 750000 },
  { month: "Oct", inflow: 1500000, outflow: 920000 },
  { month: "Nov", inflow: 2500000, outflow: 980000 },
  { month: "Dec", inflow: 1800000, outflow: 970000 },
  { month: "Jan", inflow: 2200000, outflow: 1150000 },
  { month: "Feb", inflow: 1900000, outflow: 1180000 },
  { month: "Mar", inflow: 2400000, outflow: 1200000 },
];

export function Budget() {
  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Budget Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {budgetOverview.map((item, index) => {
          const Icon = item.icon;
          const colorClasses = {
            blue: "from-blue-500 to-blue-600",
            green: "from-green-500 to-green-600",
            orange: "from-orange-500 to-orange-600",
            purple: "from-purple-500 to-purple-600",
          };

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${colorClasses[item.color]} p-4`}>
                <div className="flex items-center justify-between">
                  <Icon className="w-8 h-8 text-white opacity-80" />
                  <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full">
                    {item.trend === "up" ? (
                      <TrendingUp className="w-4 h-4 text-white" />
                    ) : item.trend === "down" ? (
                      <TrendingDown className="w-4 h-4 text-white" />
                    ) : (
                      <span className="w-4 h-0.5 bg-white"></span>
                    )}
                    <span className="text-xs text-white font-medium">{item.change}</span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-slate-500 mb-1">{item.title}</p>
                <p className="text-3xl font-bold text-slate-900">{item.value}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Spending */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-4">Monthly Spending: Planned vs Actual</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlySpending}>
              <defs>
                <linearGradient id="colorPlanned" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F97316" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
                </linearGradient>
              </defs>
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
                formatter={(value) => `$${(value / 1000000).toFixed(2)}M`}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="planned"
                stroke="#3B82F6"
                fillOpacity={1}
                fill="url(#colorPlanned)"
                name="Planned"
              />
              <Area
                type="monotone"
                dataKey="actual"
                stroke="#F97316"
                fillOpacity={1}
                fill="url(#colorActual)"
                name="Actual"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Cash Flow */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-4">Cash Flow Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={cashFlow}>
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
                formatter={(value) => `$${(value / 1000000).toFixed(2)}M`}
              />
              <Legend />
              <Bar dataKey="inflow" fill="#10B981" name="Inflow" radius={[8, 8, 0, 0]} />
              <Bar dataKey="outflow" fill="#EF4444" name="Outflow" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Category Budget Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-bold text-slate-900 mb-4">Budget by Category</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Category</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Allocated</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Spent</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Remaining</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Utilization</th>
              </tr>
            </thead>
            <tbody>
              {categoryBudget.map((category, index) => {
                const utilization = (category.spent / category.allocated) * 100;
                return (
                  <motion.tr
                    key={category.category}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.05 }}
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-4 px-4 font-semibold text-slate-900">{category.category}</td>
                    <td className="py-4 px-4 text-right text-slate-900">
                      ${(category.allocated / 1000000).toFixed(2)}M
                    </td>
                    <td className="py-4 px-4 text-right text-slate-900">
                      ${(category.spent / 1000000).toFixed(2)}M
                    </td>
                    <td className="py-4 px-4 text-right text-green-600 font-semibold">
                      ${(category.variance / 1000000).toFixed(2)}M
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-20 bg-slate-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              utilization > 80 ? "bg-orange-500" : "bg-blue-500"
                            }`}
                            style={{ width: `${utilization}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-slate-900">{utilization.toFixed(0)}%</span>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Project Budgets */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-bold text-slate-900 mb-4">Project Budget Status</h3>
        <div className="space-y-4">
          {projectBudgets.map((project, index) => {
            const utilization = (project.spent / project.budget) * 100;
            return (
              <motion.div
                key={project.project}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="p-4 rounded-lg bg-slate-50 border border-slate-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-slate-900">{project.project}</h4>
                    <p className="text-sm text-slate-600">
                      ${(project.spent / 1000000).toFixed(2)}M of ${(project.budget / 1000000).toFixed(2)}M
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === "on-track"
                        ? "bg-green-100 text-green-700"
                        : project.status === "under"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {project.status === "on-track"
                      ? "On Track"
                      : project.status === "under"
                      ? "Under Budget"
                      : "Over Budget"}
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${
                      utilization > 90
                        ? "bg-gradient-to-r from-red-500 to-red-600"
                        : "bg-gradient-to-r from-blue-500 to-blue-600"
                    }`}
                    style={{ width: `${Math.min(utilization, 100)}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-slate-600">{utilization.toFixed(1)}% utilized</span>
                  <span className="text-xs font-semibold text-green-600">
                    ${(project.variance / 1000000).toFixed(2)}M remaining
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
