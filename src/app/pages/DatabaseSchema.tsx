import { motion } from "motion/react";
import { Database, Table, Key, Link as LinkIcon } from "lucide-react";

const tables = [
  {
    name: "projects",
    color: "blue",
    fields: [
      { name: "project_id", type: "INT", key: "PK" },
      { name: "project_name", type: "VARCHAR(255)" },
      { name: "location", type: "VARCHAR(255)" },
      { name: "start_date", type: "DATE" },
      { name: "end_date", type: "DATE" },
      { name: "total_budget", type: "DECIMAL(15,2)" },
      { name: "status", type: "VARCHAR(50)" },
      { name: "created_at", type: "TIMESTAMP" },
    ],
  },
  {
    name: "construction_stages",
    color: "purple",
    fields: [
      { name: "stage_id", type: "INT", key: "PK" },
      { name: "project_id", type: "INT", key: "FK" },
      { name: "stage_name", type: "VARCHAR(100)" },
      { name: "start_date", type: "DATE" },
      { name: "end_date", type: "DATE" },
      { name: "progress_percentage", type: "DECIMAL(5,2)" },
      { name: "status", type: "VARCHAR(50)" },
    ],
  },
  {
    name: "workers",
    color: "green",
    fields: [
      { name: "worker_id", type: "INT", key: "PK" },
      { name: "name", type: "VARCHAR(255)" },
      { name: "role", type: "VARCHAR(100)" },
      { name: "project_id", type: "INT", key: "FK" },
      { name: "shift", type: "VARCHAR(50)" },
      { name: "attendance_rate", type: "DECIMAL(5,2)" },
      { name: "productivity_score", type: "DECIMAL(5,2)" },
      { name: "hire_date", type: "DATE" },
    ],
  },
  {
    name: "materials",
    color: "orange",
    fields: [
      { name: "material_id", type: "INT", key: "PK" },
      { name: "material_name", type: "VARCHAR(255)" },
      { name: "category", type: "VARCHAR(100)" },
      { name: "quantity", type: "DECIMAL(10,2)" },
      { name: "unit", type: "VARCHAR(50)" },
      { name: "reorder_level", type: "DECIMAL(10,2)" },
      { name: "supplier_id", type: "INT", key: "FK" },
      { name: "unit_cost", type: "DECIMAL(10,2)" },
    ],
  },
  {
    name: "expenses",
    color: "red",
    fields: [
      { name: "expense_id", type: "INT", key: "PK" },
      { name: "project_id", type: "INT", key: "FK" },
      { name: "category", type: "VARCHAR(100)" },
      { name: "amount", type: "DECIMAL(15,2)" },
      { name: "expense_date", type: "DATE" },
      { name: "description", type: "TEXT" },
      { name: "approved_by", type: "VARCHAR(255)" },
    ],
  },
  {
    name: "contractors",
    color: "indigo",
    fields: [
      { name: "contractor_id", type: "INT", key: "PK" },
      { name: "company_name", type: "VARCHAR(255)" },
      { name: "contact_person", type: "VARCHAR(255)" },
      { name: "phone", type: "VARCHAR(20)" },
      { name: "email", type: "VARCHAR(255)" },
      { name: "specialization", type: "VARCHAR(100)" },
      { name: "rating", type: "DECIMAL(3,2)" },
    ],
  },
  {
    name: "progress_reports",
    color: "pink",
    fields: [
      { name: "report_id", type: "INT", key: "PK" },
      { name: "project_id", type: "INT", key: "FK" },
      { name: "stage_id", type: "INT", key: "FK" },
      { name: "report_date", type: "DATE" },
      { name: "progress_percentage", type: "DECIMAL(5,2)" },
      { name: "issues", type: "TEXT" },
      { name: "recommendations", type: "TEXT" },
      { name: "reported_by", type: "VARCHAR(255)" },
    ],
  },
  {
    name: "suppliers",
    color: "teal",
    fields: [
      { name: "supplier_id", type: "INT", key: "PK" },
      { name: "supplier_name", type: "VARCHAR(255)" },
      { name: "contact_person", type: "VARCHAR(255)" },
      { name: "phone", type: "VARCHAR(20)" },
      { name: "email", type: "VARCHAR(255)" },
      { name: "materials_supplied", type: "TEXT" },
      { name: "rating", type: "DECIMAL(3,2)" },
    ],
  },
  {
    name: "drone_inspections",
    color: "cyan",
    fields: [
      { name: "inspection_id", type: "INT", key: "PK" },
      { name: "project_id", type: "INT", key: "FK" },
      { name: "inspection_date", type: "TIMESTAMP" },
      { name: "drone_id", type: "VARCHAR(50)" },
      { name: "footage_url", type: "VARCHAR(500)" },
      { name: "findings", type: "TEXT" },
      { name: "status", type: "VARCHAR(50)" },
    ],
  },
];

const relationships = [
  { from: "projects", to: "construction_stages", label: "has many" },
  { from: "projects", to: "workers", label: "employs" },
  { from: "projects", to: "expenses", label: "incurs" },
  { from: "projects", to: "progress_reports", label: "generates" },
  { from: "suppliers", to: "materials", label: "supplies" },
  { from: "projects", to: "drone_inspections", label: "monitored by" },
];

export function DatabaseSchema() {
  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    green: "from-green-500 to-green-600",
    orange: "from-orange-500 to-orange-600",
    red: "from-red-500 to-red-600",
    indigo: "from-indigo-500 to-indigo-600",
    pink: "from-pink-500 to-pink-600",
    teal: "from-teal-500 to-teal-600",
    cyan: "from-cyan-500 to-cyan-600",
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
          <Database className="w-8 h-8" />
          <div>
            <h2 className="text-2xl font-bold">Database Schema</h2>
            <p className="text-sm text-slate-300">Construction Monitoring System - Relational Database Structure</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
          <div className="bg-white/10 rounded-lg p-3">
            <p className="text-sm text-slate-300">Total Tables</p>
            <p className="text-2xl font-bold">{tables.length}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="text-sm text-slate-300">Relationships</p>
            <p className="text-2xl font-bold">{relationships.length}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="text-sm text-slate-300">Database Type</p>
            <p className="text-2xl font-bold">MySQL</p>
          </div>
        </div>
      </motion.div>

      {/* Relationships Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <LinkIcon className="w-5 h-5 text-blue-600" />
          Table Relationships
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {relationships.map((rel, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-3"
            >
              <div className="flex items-center gap-2 text-sm">
                <span className="font-semibold text-blue-700">{rel.from}</span>
                <span className="text-slate-500 text-xs">{rel.label}</span>
                <span className="font-semibold text-purple-700">{rel.to}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Database Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {tables.map((table, index) => (
          <motion.div
            key={table.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.05 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            {/* Table Header */}
            <div className={`bg-gradient-to-r ${colorClasses[table.color]} p-4 text-white`}>
              <div className="flex items-center gap-2 mb-2">
                <Table className="w-5 h-5" />
                <h3 className="font-bold text-lg">{table.name}</h3>
              </div>
              <p className="text-xs opacity-80">{table.fields.length} fields</p>
            </div>

            {/* Table Fields */}
            <div className="p-4">
              <div className="space-y-2">
                {table.fields.map((field, fieldIndex) => (
                  <motion.div
                    key={fieldIndex}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.05 + fieldIndex * 0.02 }}
                    className="flex items-center justify-between p-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      {field.key && (
                        <div
                          className={`w-6 h-6 rounded flex items-center justify-center ${
                            field.key === "PK"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          <Key className="w-3 h-3" />
                        </div>
                      )}
                      <span className="text-sm font-medium text-slate-900">{field.name}</span>
                    </div>
                    <span className="text-xs text-slate-500 font-mono">{field.type}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="bg-slate-100 rounded-xl p-6"
      >
        <h3 className="font-bold text-slate-900 mb-4">Legend</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-yellow-100 text-yellow-700 rounded flex items-center justify-center">
              <Key className="w-3 h-3" />
            </div>
            <span className="text-sm text-slate-700">Primary Key (PK)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-100 text-blue-700 rounded flex items-center justify-center">
              <Key className="w-3 h-3" />
            </div>
            <span className="text-sm text-slate-700">Foreign Key (FK)</span>
          </div>
          <div className="flex items-center gap-2">
            <LinkIcon className="w-5 h-5 text-blue-600" />
            <span className="text-sm text-slate-700">Table Relationship</span>
          </div>
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-slate-600" />
            <span className="text-sm text-slate-700">Database Table</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
