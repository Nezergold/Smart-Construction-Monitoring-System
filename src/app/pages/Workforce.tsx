import { motion } from "motion/react";
import { Users, HardHat, Award, Clock, AlertCircle, CheckCircle2, UserPlus } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const workforce = [
  {
    id: 1,
    name: "John Martinez",
    role: "Site Supervisor",
    project: "Tower A Construction",
    shift: "Day Shift",
    attendance: 98,
    productivity: 95,
    certifications: ["Safety Training", "Heavy Equipment"],
    status: "active",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Structural Engineer",
    project: "Foundation Work B",
    shift: "Day Shift",
    attendance: 100,
    productivity: 92,
    certifications: ["Professional Engineer", "Safety Training"],
    status: "active",
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Electrician",
    project: "Electrical Installation D",
    shift: "Day Shift",
    attendance: 95,
    productivity: 88,
    certifications: ["Licensed Electrician", "Safety Training"],
    status: "active",
  },
  {
    id: 4,
    name: "David Williams",
    role: "Mason",
    project: "Tower A Construction",
    shift: "Day Shift",
    attendance: 92,
    productivity: 90,
    certifications: ["Masonry Specialist", "Safety Training"],
    status: "active",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    role: "Quality Inspector",
    project: "Interior Finishing C",
    shift: "Day Shift",
    attendance: 97,
    productivity: 94,
    certifications: ["Quality Control", "Safety Training"],
    status: "active",
  },
  {
    id: 6,
    name: "Robert Thompson",
    role: "Crane Operator",
    project: "Foundation Work B",
    shift: "Night Shift",
    attendance: 89,
    productivity: 85,
    certifications: ["Heavy Equipment", "Safety Training"],
    status: "on-leave",
  },
];

const workforceStats = [
  { title: "Total Workers", value: 143, icon: Users, color: "blue" },
  { title: "Active Today", value: 127, icon: CheckCircle2, color: "green" },
  { title: "On Leave", value: 8, icon: AlertCircle, color: "orange" },
  { title: "Avg Productivity", value: "91%", icon: Award, color: "purple" },
];

const roleDistribution = [
  { role: "Engineers", count: 15, value: 10 },
  { role: "Supervisors", count: 12, value: 8 },
  { role: "Skilled Labor", count: 68, value: 48 },
  { role: "Support Staff", count: 48, value: 34 },
];

const COLORS = ["#3B82F6", "#8B5CF6", "#F97316", "#10B981"];

const upcomingTraining = [
  { title: "Advanced Safety Protocols", date: "2026-03-15", attendees: 25 },
  { title: "New Equipment Training", date: "2026-03-18", attendees: 18 },
  { title: "First Aid Certification", date: "2026-03-22", attendees: 32 },
];

export function Workforce() {
  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Workforce Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {workforceStats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: "from-blue-500 to-blue-600",
            green: "from-green-500 to-green-600",
            orange: "from-orange-500 to-orange-600",
            purple: "from-purple-500 to-purple-600",
          };

          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${colorClasses[stat.color]} p-4`}>
                <Icon className="w-8 h-8 text-white mb-2" />
              </div>
              <div className="p-4">
                <p className="text-sm text-slate-500 mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Role Distribution and Training */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Role Distribution Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-4">Workforce Distribution by Role</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={roleDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ role, count }) => `${role}: ${count}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="count"
              >
                {roleDistribution.map((entry, index) => (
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

        {/* Upcoming Training */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-4">Upcoming Training Sessions</h3>
          <div className="space-y-4">
            {upcomingTraining.map((training, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-slate-900">{training.title}</h4>
                  <HardHat className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Clock className="w-4 h-4" />
                    {new Date(training.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Users className="w-4 h-4" />
                    {training.attendees} attendees
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors">
            Schedule New Training
          </button>
        </motion.div>
      </div>

      {/* Worker Details Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900">Workforce Details</h3>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
            <UserPlus className="w-4 h-4" />
            Add Worker
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Name</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Role</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Project</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Shift</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Attendance</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Productivity</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {workforce.map((worker, index) => (
                <motion.tr
                  key={worker.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.05 }}
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                        {worker.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-slate-900">{worker.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600">{worker.role}</td>
                  <td className="py-4 px-4 text-sm text-slate-600">{worker.project}</td>
                  <td className="py-4 px-4 text-sm text-slate-600">{worker.shift}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-200 rounded-full h-2 max-w-[60px]">
                        <div
                          className={`h-2 rounded-full ${
                            worker.attendance >= 95 ? "bg-green-500" : "bg-yellow-500"
                          }`}
                          style={{ width: `${worker.attendance}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-slate-900">{worker.attendance}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-200 rounded-full h-2 max-w-[60px]">
                        <div
                          className="h-2 rounded-full bg-blue-500"
                          style={{ width: `${worker.productivity}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-slate-900">{worker.productivity}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        worker.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {worker.status === "active" ? "Active" : "On Leave"}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
