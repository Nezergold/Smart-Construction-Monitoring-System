import { motion } from "motion/react";
import {
  BarChart3,
  TrendingUp,
  AlertTriangle,
  Calendar,
  Download,
  FileText,
  Activity,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const reportTypes = [
  { name: "Project Progress", count: 24, icon: Activity, color: "blue" },
  { name: "Financial Reports", count: 18, icon: BarChart3, color: "green" },
  { name: "Safety Reports", count: 32, icon: AlertTriangle, color: "orange" },
  { name: "Quality Reports", count: 15, icon: FileText, color: "purple" },
];

const delayPredictions = [
  {
    project: "Tower A Construction",
    currentProgress: 68,
    expectedProgress: 75,
    delayRisk: 85,
    predictedDelay: 12,
    factors: ["Weather conditions", "Material delays"],
  },
  {
    project: "Foundation Work B",
    currentProgress: 42,
    expectedProgress: 45,
    delayRisk: 45,
    predictedDelay: 5,
    factors: ["Minor workforce shortage"],
  },
  {
    project: "Interior Finishing C",
    currentProgress: 85,
    expectedProgress: 80,
    delayRisk: 15,
    predictedDelay: 0,
    factors: ["Ahead of schedule"],
  },
  {
    project: "Electrical Installation D",
    currentProgress: 55,
    expectedProgress: 65,
    delayRisk: 70,
    predictedDelay: 8,
    factors: ["Equipment issues", "Subcontractor delays"],
  },
];

const performanceMetrics = [
  { metric: "Schedule", value: 72, fullMark: 100 },
  { metric: "Budget", value: 85, fullMark: 100 },
  { metric: "Quality", value: 92, fullMark: 100 },
  { metric: "Safety", value: 95, fullMark: 100 },
  { metric: "Resources", value: 78, fullMark: 100 },
  { metric: "Communication", value: 88, fullMark: 100 },
];

const productivityTrend = [
  { week: "Week 1", productivity: 75, efficiency: 70, quality: 85 },
  { week: "Week 2", productivity: 78, efficiency: 75, quality: 87 },
  { week: "Week 3", productivity: 82, efficiency: 80, quality: 90 },
  { week: "Week 4", productivity: 85, efficiency: 82, quality: 92 },
  { week: "Week 5", productivity: 88, efficiency: 85, quality: 93 },
  { week: "Week 6", productivity: 91, efficiency: 88, quality: 95 },
];

const riskAnalysis = [
  { category: "Weather", low: 20, medium: 15, high: 8 },
  { category: "Materials", low: 12, medium: 10, high: 5 },
  { category: "Labor", low: 18, medium: 8, high: 3 },
  { category: "Equipment", low: 15, medium: 12, high: 6 },
  { category: "Financial", low: 10, medium: 5, high: 2 },
];

export function Reports() {
  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Report Types */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportTypes.map((report, index) => {
          const Icon = report.icon;
          const colorClasses = {
            blue: "from-blue-500 to-blue-600",
            green: "from-green-500 to-green-600",
            orange: "from-orange-500 to-orange-600",
            purple: "from-purple-500 to-purple-600",
          };

          return (
            <motion.div
              key={report.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className={`bg-gradient-to-r ${colorClasses[report.color]} p-3 rounded-lg inline-block mb-3`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm text-slate-600 mb-1">{report.name}</p>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-slate-900">{report.count}</span>
                <button className="text-slate-400 hover:text-slate-600">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Delay Predictions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            AI-Powered Delay Predictions
          </h3>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
            Machine Learning
          </span>
        </div>

        <div className="space-y-4">
          {delayPredictions.map((prediction, index) => (
            <motion.div
              key={prediction.project}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className={`p-4 rounded-lg border-l-4 ${
                prediction.delayRisk > 70
                  ? "bg-red-50 border-red-500"
                  : prediction.delayRisk > 40
                  ? "bg-yellow-50 border-yellow-500"
                  : "bg-green-50 border-green-500"
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900 mb-2">{prediction.project}</h4>
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-slate-500">Current Progress</p>
                      <p className="text-sm font-semibold text-slate-900">{prediction.currentProgress}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Expected Progress</p>
                      <p className="text-sm font-semibold text-slate-900">{prediction.expectedProgress}%</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {prediction.factors.map((factor, i) => (
                      <span key={i} className="text-xs bg-white px-2 py-1 rounded-full text-slate-600">
                        {factor}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-center lg:text-right">
                  <div className="mb-2">
                    <p className="text-xs text-slate-500 mb-1">Delay Risk</p>
                    <div className="flex items-center justify-center lg:justify-end gap-2">
                      <div className="w-24 bg-slate-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            prediction.delayRisk > 70
                              ? "bg-red-500"
                              : prediction.delayRisk > 40
                              ? "bg-yellow-500"
                              : "bg-green-500"
                          }`}
                          style={{ width: `${prediction.delayRisk}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-bold text-slate-900">{prediction.delayRisk}%</span>
                    </div>
                  </div>
                  <div
                    className={`inline-block px-3 py-1 rounded-lg font-semibold ${
                      prediction.predictedDelay > 10
                        ? "bg-red-100 text-red-700"
                        : prediction.predictedDelay > 0
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {prediction.predictedDelay > 0
                      ? `${prediction.predictedDelay} days delay predicted`
                      : "On Schedule"}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Performance Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Radar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-4">Overall Performance Metrics</h3>
          <ResponsiveContainer width="100%" height={350}>
            <RadarChart data={performanceMetrics}>
              <PolarGrid stroke="#E2E8F0" />
              <PolarAngleAxis dataKey="metric" stroke="#64748B" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#64748B" />
              <Radar
                name="Performance"
                dataKey="value"
                stroke="#3B82F6"
                fill="#3B82F6"
                fillOpacity={0.6}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1E293B",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Productivity Trend */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-4">Productivity & Efficiency Trends</h3>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={productivityTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="week" stroke="#64748B" />
              <YAxis stroke="#64748B" domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1E293B",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="productivity"
                stroke="#3B82F6"
                strokeWidth={2}
                dot={{ fill: "#3B82F6", r: 4 }}
                name="Productivity"
              />
              <Line
                type="monotone"
                dataKey="efficiency"
                stroke="#F97316"
                strokeWidth={2}
                dot={{ fill: "#F97316", r: 4 }}
                name="Efficiency"
              />
              <Line
                type="monotone"
                dataKey="quality"
                stroke="#10B981"
                strokeWidth={2}
                dot={{ fill: "#10B981", r: 4 }}
                name="Quality"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Risk Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-bold text-slate-900 mb-4">Risk Analysis by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={riskAnalysis}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="category" stroke="#64748B" />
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
            <Bar dataKey="low" stackId="a" fill="#10B981" name="Low Risk" radius={[0, 0, 0, 0]} />
            <Bar dataKey="medium" stackId="a" fill="#F59E0B" name="Medium Risk" radius={[0, 0, 0, 0]} />
            <Bar dataKey="high" stackId="a" fill="#EF4444" name="High Risk" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-6 text-white"
      >
        <h3 className="text-lg font-bold mb-4">Generate Reports</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-4 rounded-lg transition-colors text-left">
            <Calendar className="w-6 h-6 mb-2" />
            <p className="font-semibold">Weekly Report</p>
            <p className="text-xs opacity-80">Last 7 days</p>
          </button>
          <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-4 rounded-lg transition-colors text-left">
            <BarChart3 className="w-6 h-6 mb-2" />
            <p className="font-semibold">Monthly Summary</p>
            <p className="text-xs opacity-80">Full month</p>
          </button>
          <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-4 rounded-lg transition-colors text-left">
            <TrendingUp className="w-6 h-6 mb-2" />
            <p className="font-semibold">Performance Report</p>
            <p className="text-xs opacity-80">Analytics</p>
          </button>
          <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-4 rounded-lg transition-colors text-left">
            <Download className="w-6 h-6 mb-2" />
            <p className="font-semibold">Export All Data</p>
            <p className="text-xs opacity-80">CSV/PDF</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
