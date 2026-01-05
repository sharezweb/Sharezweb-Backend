import { motion } from "framer-motion";
import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Eye,
  MousePointer,
  Timer,
  Globe,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { cn } from "@/lib/utils";

const trafficData = [
  { name: "Mon", visitors: 4000, pageViews: 2400 },
  { name: "Tue", visitors: 3000, pageViews: 1398 },
  { name: "Wed", visitors: 5000, pageViews: 9800 },
  { name: "Thu", visitors: 2780, pageViews: 3908 },
  { name: "Fri", visitors: 1890, pageViews: 4800 },
  { name: "Sat", visitors: 2390, pageViews: 3800 },
  { name: "Sun", visitors: 3490, pageViews: 4300 },
];

const sourceData = [
  { name: "Organic", value: 4500, color: "#ffcd00" },
  { name: "Direct", value: 2500, color: "#0ea5e9" },
  { name: "Social", value: 1500, color: "#22c55e" },
  { name: "Referral", value: 800, color: "#f97316" },
];

const pageData = [
  { name: "Home", views: 12500 },
  { name: "Products", views: 8200 },
  { name: "About", views: 5100 },
  { name: "Blog", views: 4800 },
  { name: "Contact", views: 3200 },
];

const Analytics = () => {
  const [timeRange, setTimeRange] = useState("7d");
  const [exportFormat, setExportFormat] = useState("pdf");
  const [isExporting, setIsExporting] = useState(false);

  // Dynamic data based on time range
  const getDataForRange = (range: string) => {
    const dataMap = {
      "24h": {
        visitors: "2.1K", pageViews: "5.8K", clickRate: "2.8%", avgSession: "3m 15s",
        traffic: [
          { name: "00:00", visitors: 120, pageViews: 340 },
          { name: "06:00", visitors: 80, pageViews: 180 },
          { name: "12:00", visitors: 450, pageViews: 890 },
          { name: "18:00", visitors: 380, pageViews: 720 },
        ]
      },
      "7d": {
        visitors: "45.2K", pageViews: "128.4K", clickRate: "3.2%", avgSession: "4m 32s",
        traffic: [
          { name: "Mon", visitors: 4000, pageViews: 2400 },
          { name: "Tue", visitors: 3000, pageViews: 1398 },
          { name: "Wed", visitors: 5000, pageViews: 9800 },
          { name: "Thu", visitors: 2780, pageViews: 3908 },
          { name: "Fri", visitors: 1890, pageViews: 4800 },
          { name: "Sat", visitors: 2390, pageViews: 3800 },
          { name: "Sun", visitors: 3490, pageViews: 4300 },
        ]
      },
      "30d": {
        visitors: "156.8K", pageViews: "425.2K", clickRate: "3.7%", avgSession: "5m 12s",
        traffic: [
          { name: "Week 1", visitors: 35000, pageViews: 95000 },
          { name: "Week 2", visitors: 42000, pageViews: 115000 },
          { name: "Week 3", visitors: 38000, pageViews: 102000 },
          { name: "Week 4", visitors: 41800, pageViews: 113200 },
        ]
      },
      "90d": {
        visitors: "487.3K", pageViews: "1.2M", clickRate: "4.1%", avgSession: "6m 8s",
        traffic: [
          { name: "Month 1", visitors: 145000, pageViews: 380000 },
          { name: "Month 2", visitors: 168000, pageViews: 425000 },
          { name: "Month 3", visitors: 174300, pageViews: 445000 },
        ]
      }
    };
    return dataMap[range] || dataMap["7d"];
  };

  const currentData = getDataForRange(timeRange);

  const metrics = [
    { icon: Users, label: "Total Visitors", value: currentData.visitors, trend: 12.5, positive: true },
    { icon: Eye, label: "Page Views", value: currentData.pageViews, trend: 8.3, positive: true },
    { icon: MousePointer, label: "Click Rate", value: currentData.clickRate, trend: 2.1, positive: false },
    { icon: Timer, label: "Avg. Session", value: currentData.avgSession, trend: 15.2, positive: true },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card rounded-xl p-3 border border-border">
          <p className="text-sm font-medium text-foreground mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-xs" style={{ color: entry.color }}>
              {entry.name}: {entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      const element = document.createElement('a');
      const file = new Blob(['Analytics Report'], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `analytics-report-${timeRange}.${exportFormat}`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 2000);
  };

  return (
    <DashboardLayout>
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 sm:mb-6 lg:mb-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Title */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-1">
              Analytics
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Track your website performance and user engagement
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Export */}
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={exportFormat}
                onChange={(e) => setExportFormat(e.target.value)}
                className="w-full sm:w-auto px-3 py-2 rounded-lg bg-secondary text-foreground text-sm border border-border focus:outline-none"
              >
                <option value="pdf">PDF</option>
                <option value="csv">CSV</option>
                <option value="xlsx">Excel</option>
              </select>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleExport}
                disabled={isExporting}
                className="w-full sm:w-auto flex justify-center items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium disabled:opacity-50"
              >
                {isExporting ? "Exporting..." : "Export Report"}
              </motion.button>
            </div>

            {/* Time Range */}
            <div className="flex items-center gap-1 bg-secondary/50 p-1 rounded-xl overflow-x-auto scrollbar-hide">
              {["24h", "7d", "30d", "90d"].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={cn(
                    "px-3 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all",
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
        </div>
      </motion.div>


      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-xl p-4 sm:p-5 lg:p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>

                <div
                  className={cn(
                    "flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium",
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
                  {Math.abs(metric.trend)}%
                </div>
              </div>

              <h3 className="text-2xl font-heading font-bold text-foreground">
                {metric.value}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {metric.label}
              </p>
            </motion.div>
          );
        })}
      </div>


      {/* Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-8">
        {/* Main Traffic Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 xl:col-span-2"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 lg:mb-6">
            <div>
              <h3 className="font-heading font-semibold text-sm sm:text-base lg:text-lg text-foreground">
                Traffic Overview
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Visitors and page views over time
              </p>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 mt-2 sm:mt-0">
              <div className="flex items-center gap-1 sm:gap-2">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-primary" />
                <span className="text-xs text-muted-foreground">Visitors</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-info" />
                <span className="text-xs text-muted-foreground">Page Views</span>
              </div>
            </div>
          </div>
          <div className="h-40 sm:h-48 lg:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={currentData.traffic}>
                <defs>
                  <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffcd00" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ffcd00" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorPageViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#3d474e" opacity={0.3} />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="visitors" stroke="#ffcd00" strokeWidth={2} fill="url(#colorVisitors)" />
                <Area type="monotone" dataKey="pageViews" stroke="#0ea5e9" strokeWidth={2} fill="url(#colorPageViews)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Traffic Sources Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6"
        >
          <div className="flex items-center justify-between mb-3 sm:mb-4 lg:mb-6">
            <h3 className="font-heading font-semibold text-sm sm:text-base lg:text-lg text-foreground">
              Traffic Sources
            </h3>
          </div>
          <div className="h-32 sm:h-40 lg:h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={25}
                  outerRadius={50}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 sm:space-y-2 mt-2 sm:mt-3 lg:mt-4">
            {sourceData.map((source) => (
              <div key={source.name} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full" style={{ backgroundColor: source.color }} />
                  <span className="text-xs sm:text-sm text-foreground">{source.name}</span>
                </div>
                <span className="text-xs sm:text-sm font-medium text-foreground">
                  {source.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Pages */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 lg:mb-6">
          <h3 className="font-heading font-semibold text-sm sm:text-base lg:text-lg text-foreground">
            Top Pages
          </h3>
          <div className="flex items-center gap-2 mt-2 sm:mt-0">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => console.log('Refresh page data')}
              className="p-1.5 sm:p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground" />
            </motion.button>
          </div>
        </div>
        <div className="h-40 sm:h-48 lg:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={pageData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#3d474e" opacity={0.3} horizontal={false} />
              <XAxis type="number" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="name" stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} width={60} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="views" fill="#ffcd00" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </DashboardLayout>
  );
};

export default Analytics;
