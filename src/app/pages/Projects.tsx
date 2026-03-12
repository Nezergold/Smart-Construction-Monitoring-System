import { motion } from "motion/react";
import { FolderKanban, Calendar, Users, DollarSign, TrendingUp, Clock, MapPin } from "lucide-react";
import { Progress } from "@radix-ui/react-progress";

const projects = [
  {
    id: 1,
    name: "Tower A - High Rise Construction",
    location: "Downtown, North Zone",
    startDate: "2024-01-15",
    endDate: "2026-12-20",
    progress: 68,
    budget: 5000000,
    spent: 3400000,
    team: 45,
    status: "on-track",
    stage: "Structural Work",
  },
  {
    id: 2,
    name: "Foundation Work B",
    location: "East Industrial Area",
    startDate: "2024-06-01",
    endDate: "2025-08-15",
    progress: 42,
    budget: 2500000,
    spent: 1050000,
    team: 28,
    status: "on-track",
    stage: "Foundation",
  },
  {
    id: 3,
    name: "Interior Finishing C",
    location: "South Residential",
    startDate: "2025-01-10",
    endDate: "2026-06-30",
    progress: 85,
    budget: 1800000,
    spent: 1530000,
    team: 32,
    status: "ahead",
    stage: "Finishing",
  },
  {
    id: 4,
    name: "Electrical Installation D",
    location: "West Commercial Zone",
    startDate: "2024-09-05",
    endDate: "2025-11-20",
    progress: 55,
    budget: 3200000,
    spent: 2100000,
    team: 38,
    status: "delayed",
    stage: "MEP Works",
  },
];

const stages = [
  { name: "Planning", count: 2, color: "blue" },
  { name: "Foundation", count: 3, color: "purple" },
  { name: "Structural", count: 5, color: "orange" },
  { name: "Finishing", count: 4, color: "green" },
];

export function Projects() {
  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stages.map((stage, index) => {
          const colorClasses = {
            blue: "from-blue-500 to-blue-600",
            purple: "from-purple-500 to-purple-600",
            orange: "from-orange-500 to-orange-600",
            green: "from-green-500 to-green-600",
          };

          return (
            <motion.div
              key={stage.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${colorClasses[stage.color]} p-4 text-white`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium opacity-90">{stage.name}</span>
                  <span className="text-2xl font-bold">{stage.count}</span>
                </div>
              </div>
              <div className="p-3 bg-slate-50">
                <p className="text-xs text-slate-600">Active Projects</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Active Projects</h2>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
            <FolderKanban className="w-4 h-4" />
            New Project
          </button>
        </div>

        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-slate-900">{project.name}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        project.status === "on-track"
                          ? "bg-green-100 text-green-700"
                          : project.status === "ahead"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {project.status === "on-track"
                        ? "On Track"
                        : project.status === "ahead"
                        ? "Ahead of Schedule"
                        : "Delayed"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin className="w-4 h-4" />
                    {project.location}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-xs text-slate-500 mb-1">Current Stage</p>
                    <p className="text-sm font-bold text-slate-900">{project.stage}</p>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">Overall Progress</span>
                  <span className="text-sm font-bold text-blue-600">{project.progress}%</span>
                </div>
                <Progress
                  value={project.progress}
                  className="h-3 bg-slate-200 rounded-full overflow-hidden"
                >
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500 rounded-full"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </Progress>
              </div>

              {/* Project Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Start Date</p>
                    <p className="text-sm font-semibold text-slate-900">
                      {new Date(project.startDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <Clock className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">End Date</p>
                    <p className="text-sm font-semibold text-slate-900">
                      {new Date(project.endDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <DollarSign className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Budget</p>
                    <p className="text-sm font-semibold text-slate-900">
                      ${(project.spent / 1000000).toFixed(1)}M / ${(project.budget / 1000000).toFixed(1)}M
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <Users className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Team Size</p>
                    <p className="text-sm font-semibold text-slate-900">{project.team} Members</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
