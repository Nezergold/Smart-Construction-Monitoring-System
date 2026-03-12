import { motion } from "motion/react";
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  DollarSign,
  Users,
  Package,
  Activity,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const kpiData = [
  {
    title: "Project Progress",
    value: "68%",
    change: "+12%",
    trend: "up",
    icon: Activity,
    color: "blue",
  },
  {
    title: "Budget Utilization",
    value: "72%",
    change: "+8%",
    trend: "up",
    icon: DollarSign,
    color: "green",
  },
  {
    title: "Material Inventory",
    value: "85%",
    change: "-5%",
    trend: "down",
    icon: Package,
    color: "orange",
  },
  {
    title: "Workforce Productivity",
    value: "92%",
    change: "+15%",
    trend: "up",
    icon: Users,
    color: "purple",
  },
];

const progressData = [
  { month: "Jan", progress: 15, target: 20 },
  { month: "Feb", progress: 28, target: 35 },
  { month: "Mar", progress: 42, target: 50 },
  { month: "Apr", progress: 55, target: 65 },
  { month: "May", progress: 68, target: 75 },
  { month: "Jun", progress: 75, target: 85 },
];

const budgetData = [
  { category: "Labor", value: 35, amount: "$1.75M" },
  { category: "Materials", value: 30, amount: "$1.50M" },
  { category: "Equipment", value: 20, amount: "$1.00M" },
  { category: "Other", value: 15, amount: "$0.75M" },
];

const COLORS = ["#3B82F6", "#F97316", "#8B5CF6", "#10B981"];

const delayRisks = [
  { project: "Tower A Construction", risk: "High", days: 15, status: "critical" },
  { project: "Foundation Work B", risk: "Medium", days: 7, status: "warning" },
  { project: "Interior Finishing C", risk: "Low", days: 2, status: "safe" },
  { project: "Electrical Installation D", risk: "Medium", days: 5, status: "warning" },
];

const recentActivities = [
  { time: "10 mins ago", activity: "Drone inspection completed for Site A", type: "success" },
  { time: "1 hour ago", activity: "Material delivery scheduled for tomorrow", type: "info" },
  { time: "2 hours ago", activity: "Budget variance detected in Project B", type: "warning" },
  { time: "3 hours ago", activity: "New worker safety training completed", type: "success" },
  { time: "5 hours ago", activity: "Equipment maintenance due next week", type: "info" },
];

export function Dashboard() {
  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          const colorClasses = {
            blue: "from-blue-500 to-blue-600",
            green: "from-green-500 to-green-600",
            orange: "from-orange-500 to-orange-600",
            purple: "from-purple-500 to-purple-600",
          };

          return (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${colorClasses[kpi.color]} p-4`}>
                <div className="flex items-center justify-between">
                  <Icon className="w-8 h-8 text-white opacity-80" />
                  <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full">
                    {kpi.trend === "up" ? (
                      <TrendingUp className="w-4 h-4 text-white" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-white" />
                    )}
                    <span className="text-xs text-white font-medium">{kpi.change}</span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-slate-500 mb-1">{kpi.title}</p>
                <p className="text-3xl font-bold text-slate-900">{kpi.value}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Progress Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-4">Project Progress vs Target</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={progressData}>
              <defs>
                <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F97316" stopOpacity={0.8} />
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
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="progress"
                stroke="#3B82F6"
                fillOpacity={1}
                fill="url(#colorProgress)"
                name="Actual Progress %"
              />
              <Area
                type="monotone"
                dataKey="target"
                stroke="#F97316"
                fillOpacity={1}
                fill="url(#colorTarget)"
                name="Target %"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Budget Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-4">Budget Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={budgetData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, value }) => `${category}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {budgetData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1E293B",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Delay Risk Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Delay Risk Alerts</h3>
            <AlertTriangle className="w-5 h-5 text-orange-500" />
          </div>
          <div className="space-y-3">
            {delayRisks.map((risk, index) => (
              <motion.div
                key={risk.project}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className={`p-4 rounded-lg border-l-4 ${
                  risk.status === "critical"
                    ? "bg-red-50 border-red-500"
                    : risk.status === "warning"
                    ? "bg-yellow-50 border-yellow-500"
                    : "bg-green-50 border-green-500"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{risk.project}</p>
                    <p className="text-sm text-slate-600">Potential delay: {risk.days} days</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      risk.status === "critical"
                        ? "bg-red-100 text-red-700"
                        : risk.status === "warning"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {risk.risk} Risk
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="flex gap-3"
              >
                <div
                  className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                    activity.type === "success"
                      ? "bg-green-500"
                      : activity.type === "warning"
                      ? "bg-yellow-500"
                      : "bg-blue-500"
                  }`}
                ></div>
                <div>
                  <p className="text-sm text-slate-900">{activity.activity}</p>
                  <p className="text-xs text-slate-500">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
