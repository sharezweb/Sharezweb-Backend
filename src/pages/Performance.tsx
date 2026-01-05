import { motion } from "framer-motion";
import { useState } from "react";
import {
  Zap,
  Clock,
  TrendingUp,
  TrendingDown,
  Server,
  Globe,
  Shield,
  Gauge,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity,
  BarChart3,
  Settings,
  RefreshCw,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { cn } from "@/lib/utils";

const performanceData = [
  { time: "00:00", loadTime: 1.2, uptime: 99.9, requests: 1200 },
  { time: "04:00", loadTime: 1.1, uptime: 99.8, requests: 800 },
  { time: "08:00", loadTime: 1.4, uptime: 99.9, requests: 2100 },
  { time: "12:00", loadTime: 1.6, uptime: 99.7, requests: 3200 },
  { time: "16:00", loadTime: 1.3, uptime: 99.9, requests: 2800 },
  { time: "20:00", loadTime: 1.2, uptime: 99.8, requests: 1900 },
];

const metrics = [
  { icon: Clock, label: "Avg Load Time", value: "1.3s", trend: -0.2, positive: true },
  { icon: Server, label: "Uptime", value: "99.8%", trend: 0.1, positive: true },
  { icon: Globe, label: "Global Requests", value: "12.4K", trend: 15.3, positive: true },
  { icon: Gauge, label: "Performance Score", value: "94", trend: 2, positive: true },
];

const alerts = [
  { type: "warning", message: "High response time detected on EU servers", time: "5 min ago", severity: "medium" },
  { type: "success", message: "CDN cache optimization completed", time: "1 hour ago", severity: "low" },
  { type: "error", message: "Database connection timeout", time: "2 hours ago", severity: "high" },
  { type: "info", message: "Scheduled maintenance completed", time: "6 hours ago", severity: "low" },
];

const optimizations = [
  { name: "Image Compression", status: "active", impact: "High", savings: "45% faster" },
  { name: "CSS Minification", status: "active", impact: "Medium", savings: "12% smaller" },
  { name: "Lazy Loading", status: "inactive", impact: "High", savings: "30% faster" },
  { name: "Browser Caching", status: "active", impact: "Medium", savings: "25% faster" },
  { name: "CDN Distribution", status: "active", impact: "High", savings: "60% faster" },
];

const regions = [
  { name: "North America", latency: "45ms", status: "excellent" },
  { name: "Europe", latency: "78ms", status: "good" },
  { name: "Asia Pacific", latency: "120ms", status: "fair" },
  { name: "South America", latency: "95ms", status: "good" },
];

const Performance = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [timeRange, setTimeRange] = useState("24h");
  const [monitoringEnabled, setMonitoringEnabled] = useState(true);
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [alertThreshold, setAlertThreshold] = useState(3);
  const [monitoringFreq, setMonitoringFreq] = useState("Every 30 seconds");
  const [optimizations, setOptimizations] = useState([
    { name: "Image Compression", status: "active", impact: "High", savings: "45% faster" },
    { name: "CSS Minification", status: "active", impact: "Medium", savings: "12% smaller" },
    { name: "Lazy Loading", status: "inactive", impact: "High", savings: "30% faster" },
    { name: "Browser Caching", status: "active", impact: "Medium", savings: "25% faster" },
    { name: "CDN Distribution", status: "active", impact: "High", savings: "60% faster" },
  ]);

  const toggleOptimization = (optName: string) => {
    setOptimizations(prev => prev.map(opt =>
      opt.name === optName
        ? { ...opt, status: opt.status === "active" ? "inactive" : "active" }
        : opt
    ));
  };

  // Dynamic data based on time range
  const getDataForRange = (range: string) => {
    const dataMap = {
      "1h": [
        { time: "00:00", loadTime: 1.1, uptime: 99.9, requests: 150 },
        { time: "00:15", loadTime: 1.0, uptime: 99.8, requests: 120 },
        { time: "00:30", loadTime: 1.3, uptime: 99.9, requests: 180 },
        { time: "00:45", loadTime: 1.2, uptime: 99.7, requests: 160 },
      ],
      "24h": [
        { time: "00:00", loadTime: 1.2, uptime: 99.9, requests: 1200 },
        { time: "04:00", loadTime: 1.1, uptime: 99.8, requests: 800 },
        { time: "08:00", loadTime: 1.4, uptime: 99.9, requests: 2100 },
        { time: "12:00", loadTime: 1.6, uptime: 99.7, requests: 3200 },
        { time: "16:00", loadTime: 1.3, uptime: 99.9, requests: 2800 },
        { time: "20:00", loadTime: 1.2, uptime: 99.8, requests: 1900 },
      ],
      "7d": [
        { time: "Mon", loadTime: 1.3, uptime: 99.8, requests: 15000 },
        { time: "Tue", loadTime: 1.2, uptime: 99.9, requests: 18000 },
        { time: "Wed", loadTime: 1.5, uptime: 99.7, requests: 22000 },
        { time: "Thu", loadTime: 1.4, uptime: 99.8, requests: 19000 },
        { time: "Fri", loadTime: 1.3, uptime: 99.9, requests: 25000 },
        { time: "Sat", loadTime: 1.1, uptime: 99.9, requests: 16000 },
        { time: "Sun", loadTime: 1.2, uptime: 99.8, requests: 14000 },
      ],
      "30d": [
        { time: "Week 1", loadTime: 1.4, uptime: 99.7, requests: 120000 },
        { time: "Week 2", loadTime: 1.3, uptime: 99.8, requests: 135000 },
        { time: "Week 3", loadTime: 1.2, uptime: 99.9, requests: 142000 },
        { time: "Week 4", loadTime: 1.1, uptime: 99.9, requests: 158000 },
      ]
    };
    return dataMap[range] || dataMap["24h"];
  };

  const currentData = getDataForRange(timeRange);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card rounded-xl p-3 border border-border">
          <p className="text-sm font-medium text-foreground mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-xs" style={{ color: entry.color }}>
              {entry.name}: {entry.value}{entry.name === "loadTime" ? "s" : entry.name === "uptime" ? "%" : ""}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <DashboardLayout>
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 sm:mb-6 lg:mb-8"
      >
        <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-1 sm:mb-2">
              Performance Monitor
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Track and optimize your website's performance metrics
            </p>
          </div>

          {/* Time Range Selector */}
          <div className="flex items-center gap-0.5 sm:gap-1 lg:gap-2 bg-secondary/50 p-0.5 sm:p-1 rounded-xl overflow-x-auto">
            {["1h", "24h", "7d", "30d"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={cn(
                  "px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap",
                  timeRange === range
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-0.5 sm:gap-1 lg:gap-2 bg-secondary/50 p-0.5 sm:p-1 rounded-xl mb-4 sm:mb-6 lg:mb-8 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {[
          { id: "overview", label: "Overview", fullLabel: "Performance Overview", icon: BarChart3 },
          { id: "monitoring", label: "Monitoring", fullLabel: "Real-time Monitoring", icon: Activity },
          { id: "optimization", label: "Optimize", fullLabel: "Optimization Tools", icon: Zap },
          { id: "alerts", label: "Alerts", fullLabel: "Alerts & Issues", icon: AlertTriangle },
          { id: "settings", label: "Settings", fullLabel: "Performance Settings", icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-1 sm:gap-2 px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap",
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">{tab.fullLabel}</span>
              <span className="sm:hidden">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Performance Overview Section */}
      {activeTab === "overview" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Metrics Cards */}
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="glass-card rounded-xl p-4 sm:p-5 lg:p-6"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-primary" />
                    </div>

                    <div
                      className={cn(
                        "flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium",
                        metric.positive
                          ? "bg-success/20 text-success"
                          : "bg-destructive/20 text-destructive"
                      )}
                    >
                      {metric.positive ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      <span>{Math.abs(metric.trend)}%</span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground">
                    {metric.value}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    {metric.label}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Performance Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-xl p-4 sm:p-6"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
              <div>
                <h3 className="font-heading font-semibold text-base sm:text-lg text-foreground">
                  Performance Trends
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Load time and uptime over the last 24 hours
                </p>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-xs text-muted-foreground">Load Time</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-success" />
                  <span className="text-xs text-muted-foreground">Uptime</span>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="h-44 sm:h-56 lg:h-64 -mx-2 sm:mx-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={currentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#3d474e" opacity={0.25} />
                  <XAxis
                    dataKey="time"
                    stroke="#6b7280"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#6b7280"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="loadTime"
                    stroke="#ffcd00"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="uptime"
                    stroke="#22c55e"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Real-time Monitoring Section */}
      {activeTab === "monitoring" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Global Performance */}
            <div className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <h3 className="font-heading font-semibold text-sm sm:text-base lg:text-lg text-foreground mb-3 sm:mb-4">
                Global Performance
              </h3>
              <div className="space-y-4">
                {regions.map((region, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-secondary/30"
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                      <span className="text-sm sm:text-base font-medium text-foreground">{region.name}</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="text-xs sm:text-sm text-muted-foreground">{region.latency}</span>
                      <div className={cn(
                        "w-3 h-3 rounded-full",
                        region.status === "excellent" ? "bg-success" :
                          region.status === "good" ? "bg-warning" : "bg-destructive"
                      )} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Request Volume */}
            <div className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <h3 className="font-heading font-semibold text-sm sm:text-base lg:text-lg text-foreground mb-3 sm:mb-4">
                Request Volume
              </h3>
              <div className="h-32 sm:h-40 lg:h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={currentData}>
                    <defs>
                      <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ffcd00" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#ffcd00" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#3d474e" opacity={0.3} />
                    <XAxis dataKey="time" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="requests" stroke="#ffcd00" strokeWidth={2} fill="url(#colorRequests)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Optimization Tools Section */}
      {activeTab === "optimization" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
              Performance Optimizations
            </h2>

            <div className="space-y-3 sm:space-y-4">
              {optimizations.map((opt, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-secondary/30 border border-border"
                >
                  {/* Left: Icon + Info */}
                  <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-medium text-foreground break-words">
                        {opt.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        {opt.impact} impact • {opt.savings}
                      </p>
                    </div>
                  </div>

                  {/* Right: Status + Toggle */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
                    <div
                      className={cn(
                        "px-2.5 py-0.5 rounded-md sm:rounded-lg text-xs font-medium capitalize",
                        opt.status === "active"
                          ? "bg-success/20 text-success"
                          : "bg-muted/20 text-muted-foreground"
                      )}
                    >
                      {opt.status}
                    </div>

                    <button
                      onClick={() => toggleOptimization(opt.name)}
                      className={cn(
                        "relative w-11 h-6 sm:w-12 sm:h-6 rounded-full transition-colors",
                        opt.status === "active"
                          ? "bg-primary"
                          : "bg-secondary border border-border"
                      )}
                    >
                      <span
                        className={cn(
                          "absolute top-0.5 w-4 h-4 rounded-full transition-all",
                          opt.status === "active"
                            ? "right-0.5 bg-primary-foreground"
                            : "left-0.5 bg-muted-foreground"
                        )}
                      />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      )}

      {/* Alerts & Issues Section */}
      {activeTab === "alerts" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
              Recent Alerts & Issues
            </h2>

            <div className="space-y-3 sm:space-y-4">
              {alerts.map((alert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-secondary/30 border border-border"
                >
                  {/* Icon */}
                  <div
                    className={cn(
                      "w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0",
                      alert.type === "error"
                        ? "bg-destructive/20"
                        : alert.type === "warning"
                          ? "bg-warning/20"
                          : alert.type === "success"
                            ? "bg-success/20"
                            : "bg-info/20"
                    )}
                  >
                    {alert.type === "error" && (
                      <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-destructive" />
                    )}
                    {alert.type === "warning" && (
                      <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-warning" />
                    )}
                    {alert.type === "success" && (
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-success" />
                    )}
                    {alert.type === "info" && (
                      <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-info" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm sm:text-base font-medium text-foreground leading-snug break-words">
                      {alert.message}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                      {alert.time}
                    </p>
                  </div>

                  {/* Severity */}
                  <div
                    className={cn(
                      "self-start sm:self-center px-2.5 py-0.5 rounded-md sm:rounded-lg text-xs font-medium capitalize",
                      alert.severity === "high"
                        ? "bg-destructive/20 text-destructive"
                        : alert.severity === "medium"
                          ? "bg-warning/20 text-warning"
                          : "bg-success/20 text-success"
                    )}
                  >
                    {alert.severity}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      )}

      {/* Performance Settings Section */}
      {activeTab === "settings" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
              Performance Monitoring Settings
            </h2>

            <div className="space-y-5 sm:space-y-6">
              {/* Toggle Item */}
              {[
                {
                  title: "Real-time Monitoring",
                  desc: "Enable continuous performance tracking",
                  value: monitoringEnabled,
                  onChange: () => setMonitoringEnabled(!monitoringEnabled),
                },
                {
                  title: "Alert Notifications",
                  desc: "Get notified of performance issues",
                  value: alertsEnabled,
                  onChange: () => setAlertsEnabled(!alertsEnabled),
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-secondary/30"
                >
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm sm:text-base font-medium text-foreground">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>

                  <button
                    onClick={item.onChange}
                    className={cn(
                      "relative w-12 h-6 rounded-full transition-all self-end sm:self-center",
                      item.value
                        ? "bg-primary"
                        : "bg-secondary border border-border"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-1 w-4 h-4 rounded-full transition-all",
                        item.value
                          ? "right-1 bg-primary-foreground"
                          : "left-1 bg-muted-foreground"
                      )}
                    />
                  </button>
                </div>
              ))}

              {/* Range */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
                  Alert Threshold (Load Time)
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={alertThreshold}
                  onChange={(e) => setAlertThreshold(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>1s</span>
                  <span>5s</span>
                  <span>10s</span>
                </div>
              </div>

              {/* Select */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
                  Monitoring Frequency
                </label>
                <select
                  value={monitoringFreq}
                  onChange={(e) => setMonitoringFreq(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option>Every 30 seconds</option>
                  <option>Every minute</option>
                  <option>Every 5 minutes</option>
                  <option>Every 15 minutes</option>
                </select>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </DashboardLayout>
  );
};

export default Performance;