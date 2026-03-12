import { motion } from "motion/react";
import {
  GitBranch,
  Building2,
  DollarSign,
  TrendingUp,
  Server,
  Users,
  Database,
  Radio,
  Shield,
  Cpu,
  ArrowRight,
} from "lucide-react";

const departments = [
  {
    name: "Operations",
    icon: Building2,
    color: "blue",
    functions: [
      "Project Planning",
      "Site Monitoring",
      "Resource Allocation",
      "Quality Control",
    ],
    dataInputs: ["Project schedules", "Site inspections", "Worker assignments", "Quality reports"],
    dataOutputs: ["Progress updates", "Issue reports", "Resource requests"],
  },
  {
    name: "Finance",
    icon: DollarSign,
    color: "green",
    functions: ["Budget Management", "Expense Tracking", "Invoice Processing", "Financial Reporting"],
    dataInputs: ["Expense records", "Contractor invoices", "Purchase orders", "Payroll data"],
    dataOutputs: ["Financial reports", "Budget alerts", "Payment approvals"],
  },
  {
    name: "Marketing",
    icon: TrendingUp,
    color: "purple",
    functions: [
      "Client Relations",
      "Project Documentation",
      "Progress Reporting",
      "Stakeholder Communication",
    ],
    dataInputs: ["Project milestones", "Progress photos", "Client feedback", "Completion data"],
    dataOutputs: ["Marketing materials", "Client reports", "Case studies"],
  },
  {
    name: "IT/Technology",
    icon: Server,
    color: "orange",
    functions: [
      "System Maintenance",
      "Data Management",
      "Drone Operations",
      "Analytics & AI",
    ],
    dataInputs: ["System logs", "Drone footage", "Sensor data", "Performance metrics"],
    dataOutputs: ["Technical reports", "Data insights", "Predictive analytics"],
  },
];

const systemComponents = [
  {
    name: "User Interface Layer",
    icon: Users,
    description: "Web & mobile dashboards for all stakeholders",
    color: "blue",
  },
  {
    name: "Application Layer",
    icon: Cpu,
    description: "Business logic, workflows, and processing",
    color: "purple",
  },
  {
    name: "Data Layer",
    icon: Database,
    description: "Database management and storage",
    color: "green",
  },
  {
    name: "IoT/Drone Layer",
    icon: Radio,
    description: "Real-time monitoring and data collection",
    color: "orange",
  },
  {
    name: "Security Layer",
    icon: Shield,
    description: "Authentication, authorization, and encryption",
    color: "red",
  },
];

const dataFlows = [
  {
    from: "Operations",
    to: "IT/Technology",
    data: "Site monitoring requests, Progress data",
    color: "blue",
  },
  {
    from: "Operations",
    to: "Finance",
    data: "Resource usage, Material orders",
    color: "green",
  },
  {
    from: "Finance",
    to: "Operations",
    data: "Budget approvals, Payment confirmations",
    color: "green",
  },
  {
    from: "Marketing",
    to: "Operations",
    data: "Client requirements, Project updates needed",
    color: "purple",
  },
  {
    from: "IT/Technology",
    to: "All Departments",
    data: "Analytics reports, System updates",
    color: "orange",
  },
  {
    from: "Operations",
    to: "Marketing",
    data: "Progress photos, Milestone completions",
    color: "purple",
  },
];

export function DataFlow() {
  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600",
    purple: "from-purple-500 to-purple-600",
    orange: "from-orange-500 to-orange-600",
    red: "from-red-500 to-red-600",
  };

  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl shadow-lg p-6 text-white"
      >
        <div className="flex items-center gap-3 mb-4">
          <GitBranch className="w-8 h-8" />
          <div>
            <h2 className="text-2xl font-bold">Data Flow Diagram</h2>
            <p className="text-sm text-slate-300">
              Information flow between departments and system components
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-4">
          <div className="bg-white/10 rounded-lg p-3">
            <p className="text-sm text-slate-300">Departments</p>
            <p className="text-2xl font-bold">{departments.length}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="text-sm text-slate-300">System Layers</p>
            <p className="text-2xl font-bold">{systemComponents.length}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="text-sm text-slate-300">Data Flows</p>
            <p className="text-2xl font-bold">{dataFlows.length}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="text-sm text-slate-300">Integration</p>
            <p className="text-2xl font-bold">Real-time</p>
          </div>
        </div>
      </motion.div>

      {/* System Architecture */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-bold text-slate-900 mb-4">System Architecture Layers</h3>
        <div className="space-y-3">
          {systemComponents.map((component, index) => {
            const Icon = component.icon;
            return (
              <motion.div
                key={component.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="relative"
              >
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg border-l-4 border-l-blue-500">
                  <div className={`bg-gradient-to-r ${colorClasses[component.color]} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900">{component.name}</h4>
                    <p className="text-sm text-slate-600">{component.description}</p>
                  </div>
                </div>
                {index < systemComponents.length - 1 && (
                  <div className="flex justify-center my-2">
                    <ArrowRight className="w-5 h-5 text-slate-400 rotate-90" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Department Data Flow */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Department Information Flow</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {departments.map((dept, index) => {
            const Icon = dept.icon;
            return (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                {/* Department Header */}
                <div className={`bg-gradient-to-r ${colorClasses[dept.color]} p-4 text-white`}>
                  <div className="flex items-center gap-3">
                    <Icon className="w-6 h-6" />
                    <h4 className="font-bold text-lg">{dept.name}</h4>
                  </div>
                </div>

                {/* Department Details */}
                <div className="p-4 space-y-4">
                  {/* Functions */}
                  <div>
                    <h5 className="text-sm font-semibold text-slate-700 mb-2">Key Functions</h5>
                    <div className="flex flex-wrap gap-2">
                      {dept.functions.map((func, i) => (
                        <span
                          key={i}
                          className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-full"
                        >
                          {func}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Data Inputs */}
                  <div>
                    <h5 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-green-600" />
                      Data Inputs
                    </h5>
                    <ul className="space-y-1">
                      {dept.dataInputs.map((input, i) => (
                        <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          {input}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Data Outputs */}
                  <div>
                    <h5 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-blue-600 rotate-180" />
                      Data Outputs
                    </h5>
                    <ul className="space-y-1">
                      {dept.dataOutputs.map((output, i) => (
                        <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                          {output}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Data Flow Connections */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-bold text-slate-900 mb-4">Inter-Department Data Flows</h3>
        <div className="space-y-3">
          {dataFlows.map((flow, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + index * 0.05 }}
              className="p-4 bg-gradient-to-r from-slate-50 to-white rounded-lg border border-slate-200"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="flex items-center gap-2 min-w-[200px]">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    {flow.from}
                  </span>
                  <ArrowRight className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                    {flow.to}
                  </span>
                </div>
                <div className="flex-1 text-sm text-slate-600 bg-white px-3 py-2 rounded-lg border border-slate-200">
                  {flow.data}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* System Integration Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white"
      >
        <h3 className="text-lg font-bold mb-4">System Integration Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Database className="w-6 h-6 mb-2" />
            <h4 className="font-semibold mb-1">Centralized Database</h4>
            <p className="text-sm opacity-90">Single source of truth for all project data</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Radio className="w-6 h-6 mb-2" />
            <h4 className="font-semibold mb-1">Real-time Updates</h4>
            <p className="text-sm opacity-90">Live data synchronization across departments</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Shield className="w-6 h-6 mb-2" />
            <h4 className="font-semibold mb-1">Secure Access</h4>
            <p className="text-sm opacity-90">Role-based permissions and encryption</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Cpu className="w-6 h-6 mb-2" />
            <h4 className="font-semibold mb-1">AI-Powered Analytics</h4>
            <p className="text-sm opacity-90">Predictive insights and automation</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <GitBranch className="w-6 h-6 mb-2" />
            <h4 className="font-semibold mb-1">API Integration</h4>
            <p className="text-sm opacity-90">Connect with external systems</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Users className="w-6 h-6 mb-2" />
            <h4 className="font-semibold mb-1">Multi-User Support</h4>
            <p className="text-sm opacity-90">Collaborative workflows and access</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
