import { motion } from "framer-motion";
import { useState } from "react";
import {
  Globe,
  Folder,
  Mic,
  TrendingUp,
  X,
} from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { KPICard } from "@/components/dashboard/KPICard";
import { WebsiteCard } from "@/components/dashboard/WebsiteCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { AIInsightsPanel } from "@/components/dashboard/AIInsightsPanel";
import { AnalyticsChart } from "@/components/dashboard/AnalyticsChart";
import { VoiceCommandInput } from "@/components/dashboard/VoiceCommandInput";
import { useAuth } from "@/contexts/AuthContext";

const kpis = [
  { icon: Globe, label: "Total Websites", value: 12, trend: { value: 8, positive: true } },
  { icon: Folder, label: "Active Projects", value: 5, trend: { value: 12, positive: true } },
  { icon: Mic, label: "Voice Commands", value: 847, trend: { value: 24, positive: true } },
  { icon: TrendingUp, label: "AI Score", value: 94, suffix: "%", trend: { value: 3, positive: true } },
];

const websites = [
  { name: "Tech Startup", url: "techstartup.com", status: "live" as const, traffic: "12.5K" },
  { name: "E-Commerce Store", url: "mystore.io", status: "live" as const, traffic: "8.2K" },
  { name: "Portfolio Site", url: "portfolio.dev", status: "draft" as const, traffic: "0" },
  { name: "Blog Platform", url: "myblog.com", status: "maintenance" as const, traffic: "3.1K" },
];

const Index = () => {
  const { user } = useAuth();
  const [showNewWebsiteModal, setShowNewWebsiteModal] = useState(false);
  const [websites, setWebsites] = useState([
    { name: "Tech Startup", url: "techstartup.com", status: "live" as const, traffic: "12.5K" },
    { name: "E-Commerce Store", url: "mystore.io", status: "live" as const, traffic: "8.2K" },
    { name: "Portfolio Site", url: "portfolio.dev", status: "draft" as const, traffic: "0" },
    { name: "Blog Platform", url: "myblog.com", status: "maintenance" as const, traffic: "3.1K" },
  ]);

  const handleNewWebsite = () => {
    setShowNewWebsiteModal(true);
  };

  const handleCreateWebsite = (name: string, template: string) => {
    const newWebsite = {
      name,
      url: name.toLowerCase().replace(/\s+/g, '') + '.com',
      status: 'draft' as const,
      traffic: '0'
    };
    setWebsites([...websites, newWebsite]);
    setShowNewWebsiteModal(false);
  };
  return (
    <DashboardLayout>
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 sm:mb-8"
      >
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2">
          Welcome back, <span className="gradient-text">{user?.displayName || user?.email?.split('@')[0] || 'User'}</span>
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Here's what's happening with your websites today.
        </p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        {kpis.map((kpi, index) => (
          <KPICard
            key={kpi.label}
            icon={kpi.icon}
            label={kpi.label}
            value={kpi.value}
            suffix={kpi.suffix}
            trend={kpi.trend}
            delay={index * 100}
          />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {/* Analytics Chart - 2 cols */}
        <div className="xl:col-span-2">
          <AnalyticsChart />
        </div>

        {/* Recent Activity - 1 col */}
        <div>
          <RecentActivity />
        </div>
      </div>

      {/* Voice Command & AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <VoiceCommandInput />
        <AIInsightsPanel />
      </div>

      {/* Websites Grid */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-6"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
          <div>
            <h2 className="text-base sm:text-xl font-heading font-semibold text-foreground">
              My Websites
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Manage and monitor your website portfolio
            </p>
          </div>

          <button
            onClick={handleNewWebsite}
            className="w-full sm:w-auto flex items-center justify-center px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors text-sm"
          >
            + New Website
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
          {websites.map((website, index) => (
            <WebsiteCard
              key={website.name}
              {...website}
              delay={600 + index * 100}
            />
          ))}
        </div>
      </motion.div>


      {/* New Website Modal */}
      {showNewWebsiteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            onClick={() => setShowNewWebsiteModal(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative glass-card rounded-2xl p-4 sm:p-6 w-full max-w-md mx-4"
          >
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-heading font-bold">Create New Website</h2>
              <button
                onClick={() => setShowNewWebsiteModal(false)}
                className="p-2 hover:bg-secondary rounded-lg"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            <CreateWebsiteForm onSubmit={handleCreateWebsite} />
          </motion.div>
        </div>
      )}
    </DashboardLayout>
  );
};

function CreateWebsiteForm({ onSubmit }: { onSubmit: (name: string, template: string) => void }) {
  const [name, setName] = useState("");
  const [template, setTemplate] = useState("Business");

  const handleSubmit = () => {
    if (name.trim()) {
      onSubmit(name, template);
      setName("");
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Website Name</label>
        <input
          type="text"
          placeholder="Enter website name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded-xl bg-secondary border border-border focus:ring-2 focus:ring-primary/50 outline-none"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Template</label>
        <select
          value={template}
          onChange={(e) => setTemplate(e.target.value)}
          className="w-full p-3 rounded-xl bg-secondary border border-border focus:ring-2 focus:ring-primary/50 outline-none"
        >
          <option>Business</option>
          <option>Portfolio</option>
          <option>E-commerce</option>
          <option>Blog</option>
        </select>
      </div>
      <div className="flex gap-3 pt-4">
        <button
          onClick={() => setName("")}
          className="flex-1 py-3 bg-secondary text-foreground rounded-xl font-medium"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={!name.trim()}
          className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl font-medium disabled:opacity-50"
        >
          Create Website
        </button>
      </div>
    </div>
  );
};

export default Index;
