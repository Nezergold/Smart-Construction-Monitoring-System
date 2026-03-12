import { useState } from "react";
import { motion } from "motion/react";
import {
  Radio,
  Video,
  Camera,
  MapPin,
  Maximize2,
  Play,
  Pause,
  RotateCcw,
  AlertCircle,
  CheckCircle2,
  Eye,
  Shield,
  FileText,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const droneFeeds = [
  {
    id: 1,
    name: "Site A - Tower Construction",
    location: "North Zone",
    status: "live",
    image: "https://images.unsplash.com/photo-1687079661067-37edf116d6f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwYWVyaWFsJTIwZHJvbmUlMjB2aWV3fGVufDF8fHx8MTc3MzE1ODY4MHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    name: "Site B - Foundation Work",
    location: "East Zone",
    status: "live",
    image: "https://images.unsplash.com/photo-1767122225720-1d11b6a7f79f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWlsZGluZyUyMGNvbnN0cnVjdGlvbiUyMHByb2dyZXNzfGVufDF8fHx8MTc3MzI2MjE5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    name: "Site C - Safety Inspection",
    location: "South Zone",
    status: "recording",
    image: "https://images.unsplash.com/photo-1694521787162-5373b598945c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3b3JrZXJzJTIwc2FmZXR5fGVufDF8fHx8MTc3MzI1OTE3Nnww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const inspectionData = [
  { title: "Aerial Site Inspections", count: 24, icon: Eye, color: "blue" },
  { title: "Safety Monitoring", count: 18, icon: Shield, color: "green" },
  { title: "Progress Documentation", count: 32, icon: FileText, color: "orange" },
  { title: "Active Alerts", count: 3, icon: AlertCircle, color: "red" },
];

const recentInspections = [
  {
    site: "Tower A - Floor 12",
    time: "15 mins ago",
    status: "completed",
    findings: "No issues detected",
    inspector: "Drone Unit 01",
  },
  {
    site: "Foundation B - Section 3",
    time: "1 hour ago",
    status: "completed",
    findings: "Minor safety concern flagged",
    inspector: "Drone Unit 02",
  },
  {
    site: "Electrical Work C",
    time: "2 hours ago",
    status: "in-progress",
    findings: "Inspection ongoing",
    inspector: "Drone Unit 03",
  },
  {
    site: "Roofing D - West Wing",
    time: "3 hours ago",
    status: "completed",
    findings: "All systems normal",
    inspector: "Drone Unit 01",
  },
];

export function SiteMonitoring() {
  const [selectedFeed, setSelectedFeed] = useState(droneFeeds[0]);
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {inspectionData.map((item, index) => {
          const Icon = item.icon;
          const colorClasses = {
            blue: "from-blue-500 to-blue-600",
            green: "from-green-500 to-green-600",
            orange: "from-orange-500 to-orange-600",
            red: "from-red-500 to-red-600",
          };

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`bg-gradient-to-r ${colorClasses[item.color]} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-3xl font-bold text-slate-900">{item.count}</span>
              </div>
              <p className="text-sm text-slate-600">{item.title}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Main Live Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white rounded-xl shadow-lg overflow-hidden"
        >
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-red-500 p-2 rounded-lg animate-pulse">
                <Radio className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-white">{selectedFeed.name}</h3>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3 h-3 text-slate-300" />
                  <span className="text-sm text-slate-300">{selectedFeed.location}</span>
                  <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                    LIVE
                  </span>
                </div>
              </div>
            </div>
            <button className="text-white hover:bg-white/10 p-2 rounded-lg transition-colors">
              <Maximize2 className="w-5 h-5" />
            </button>
          </div>

          <div className="relative aspect-video bg-slate-900">
            <ImageWithFallback
              src={selectedFeed.image}
              alt={selectedFeed.name}
              className="w-full h-full object-cover"
            />
            {/* Live Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

            {/* Video Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="bg-white/20 backdrop-blur-sm hover:bg-white/30 p-3 rounded-lg transition-colors"
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5 text-white" />
                    ) : (
                      <Play className="w-5 h-5 text-white" />
                    )}
                  </button>
                  <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 p-3 rounded-lg transition-colors">
                    <Camera className="w-5 h-5 text-white" />
                  </button>
                  <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 p-3 rounded-lg transition-colors">
                    <RotateCcw className="w-5 h-5 text-white" />
                  </button>
                </div>
                <div className="text-white text-sm bg-black/40 backdrop-blur-sm px-3 py-1 rounded-lg">
                  {new Date().toLocaleTimeString()}
                </div>
              </div>
            </div>

            {/* Connection Info */}
            <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Connection: Stable</span>
              </div>
              <div className="text-xs text-slate-300 mt-1">Quality: 1080p HD</div>
            </div>
          </div>

          {/* Drone Info Panel */}
          <div className="p-4 bg-slate-50 border-t border-slate-200">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-xs text-slate-500 mb-1">Altitude</p>
                <p className="text-sm font-bold text-slate-900">45.2m</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Battery</p>
                <p className="text-sm font-bold text-green-600">87%</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Speed</p>
                <p className="text-sm font-bold text-slate-900">2.5 m/s</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Signal</p>
                <p className="text-sm font-bold text-green-600">Excellent</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feed Selection */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <div className="bg-white rounded-xl shadow-lg p-4">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Video className="w-5 h-5 text-blue-600" />
              Available Feeds
            </h3>
            <div className="space-y-3">
              {droneFeeds.map((feed) => (
                <motion.button
                  key={feed.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedFeed(feed)}
                  className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                    selectedFeed.id === feed.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        feed.status === "live" ? "bg-red-500 animate-pulse" : "bg-yellow-500"
                      }`}
                    ></div>
                    <span className="font-semibold text-sm text-slate-900">{feed.name}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="w-3 h-3" />
                    {feed.location}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg p-6 text-white">
            <h4 className="font-bold mb-3">Drone Features</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Real-time aerial inspection
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                HD video & photo capture
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Safety monitoring & alerts
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Progress documentation
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Thermal imaging available
              </li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Recent Inspections */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Drone Inspections</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Site</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Time</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Findings</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Inspector</th>
              </tr>
            </thead>
            <tbody>
              {recentInspections.map((inspection, index) => (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <td className="py-3 px-4 text-sm text-slate-900 font-medium">{inspection.site}</td>
                  <td className="py-3 px-4 text-sm text-slate-600">{inspection.time}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        inspection.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {inspection.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-600">{inspection.findings}</td>
                  <td className="py-3 px-4 text-sm text-slate-600">{inspection.inspector}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
