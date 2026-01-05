import { motion } from "framer-motion";
import { useState } from "react";
import {
  PenTool,
  FileText,
  Image,
  Video,
  Mic2,
  Sparkles,
  Copy,
  Download,
  RefreshCw,
  Wand2,
  BookOpen,
  MessageSquare,
  Hash,
  Globe,
  Zap,
} from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { cn } from "@/lib/utils";

const contentTypes = [
  { id: "blog", icon: FileText, label: "Blog Posts", description: "SEO-optimized articles and posts" },
  { id: "social", icon: MessageSquare, label: "Social Media", description: "Engaging social content" },
  { id: "product", icon: Sparkles, label: "Product Descriptions", description: "Compelling product copy" },
  { id: "email", icon: PenTool, label: "Email Campaigns", description: "Marketing email content" },
  { id: "landing", icon: Globe, label: "Landing Pages", description: "High-converting page copy" },
];

const recentContent = [
  { title: "10 Tips for Better Web Design", type: "Blog Post", status: "completed", time: "2 hours ago" },
  { title: "Summer Sale Campaign", type: "Email", status: "generating", time: "5 minutes ago" },
  { title: "Product Launch Announcement", type: "Social Media", status: "completed", time: "1 day ago" },
  { title: "About Us Page Content", type: "Landing Page", status: "completed", time: "2 days ago" },
];

const templates = [
  { name: "How-to Guide", category: "Blog", uses: 1247 },
  { name: "Product Launch", category: "Social", uses: 892 },
  { name: "Welcome Email", category: "Email", uses: 2156 },
  { name: "Feature Highlight", category: "Product", uses: 634 },
  { name: "Hero Section", category: "Landing", uses: 1789 },
];

const ContentGenerator = () => {
  const [activeTab, setActiveTab] = useState("generator");
  const [selectedType, setSelectedType] = useState("blog");
  const [isGenerating, setIsGenerating] = useState(false);
  const [creativity, setCreativity] = useState(70);
  const [autoSave, setAutoSave] = useState(true);
  const [language, setLanguage] = useState("English");

  return (
    <DashboardLayout>
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2">
              Content Generator
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Create engaging content with AI-powered writing assistance
            </p>
          </div>
        </div>
      </motion.div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-1 sm:gap-2 bg-secondary/50 p-1 rounded-xl mb-8 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {[
          { id: "generator", label: "Content Generator", icon: Wand2 },
          { id: "templates", label: "Templates Library", icon: BookOpen },
          { id: "history", label: "Content History", icon: FileText },
          { id: "analytics", label: "Content Analytics", icon: Zap },
          { id: "settings", label: "AI Settings", icon: Sparkles },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap flex-shrink-0",
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.id === 'generator' ? 'Generate' : tab.id === 'templates' ? 'Templates' : tab.id === 'history' ? 'History' : tab.id === 'analytics' ? 'Analytics' : 'Settings'}</span>
            </button>
          );
        })}
      </div>

      {/* Content Generator Section */}
      {activeTab === "generator" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6"
        >
          {/* Content Type Selection */}
          <div className="glass-card rounded-2xl p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-heading font-semibold text-foreground mb-4">
              Content Type
            </h2>
            <div className="space-y-3">
              {contentTypes.map((type, index) => {
                const Icon = type.icon;
                return (
                  <motion.button
                    key={type.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedType(type.id)}
                    className={cn(
                      "w-full flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl text-left transition-all",
                      selectedType === type.id
                        ? "bg-primary/20 border border-primary/30 text-primary"
                        : "bg-secondary/30 border border-border hover:bg-secondary/50"
                    )}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    <div>
                      <h3 className="font-medium text-sm sm:text-base">{type.label}</h3>
                      <p className="text-xs text-muted-foreground">{type.description}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Content Input Form */}
          <div className="lg:col-span-2 glass-card rounded-2xl p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-heading font-semibold text-foreground mb-4">
              Generate Content
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Topic or Keywords
                </label>
                <input
                  type="text"
                  placeholder="Enter your topic or keywords..."
                  className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm sm:text-base"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Tone
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm sm:text-base">
                    <option>Professional</option>
                    <option>Casual</option>
                    <option>Friendly</option>
                    <option>Formal</option>
                    <option>Creative</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Length
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm sm:text-base">
                    <option>Short (100-300 words)</option>
                    <option>Medium (300-600 words)</option>
                    <option>Long (600+ words)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Additional Instructions
                </label>
                <textarea
                  rows={3}
                  placeholder="Any specific requirements or style preferences..."
                  className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm sm:text-base"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsGenerating(!isGenerating)}
                disabled={isGenerating}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium disabled:opacity-50 text-sm sm:text-base"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    Generate Content
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Templates Library Section */}
      {activeTab === "templates" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass-card rounded-2xl p-4 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
              Popular Templates
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {templates.map((template, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-3 sm:p-4 rounded-xl bg-secondary/30 border border-border hover:bg-secondary/50 transition-all flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <h3 className="font-medium text-foreground truncate">{template.name}</h3>
                    <span className="px-2 py-1 rounded-lg bg-primary/20 text-primary text-xs truncate">
                      {template.category}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">
                    Used {template.uses.toLocaleString()} times
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      )}

      {/* Content History Section */}
      {activeTab === "history" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass-card rounded-2xl p-4 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
              Recent Content
            </h2>
            <div className="space-y-3 sm:space-y-4">
              {recentContent.map((content, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 rounded-xl bg-secondary/30 border border-border gap-3 sm:gap-0"
                >
                  {/* Content Info */}
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-medium text-foreground truncate">{content.title}</h3>
                      <p className="text-sm text-muted-foreground truncate">
                        {content.type} • {content.time}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 mt-2 sm:mt-0">
                    <div
                      className={cn(
                        "px-2 sm:px-3 py-1 rounded-lg text-xs font-medium shrink-0",
                        content.status === "completed"
                          ? "bg-success/20 text-success"
                          : "bg-warning/20 text-warning"
                      )}
                    >
                      {content.status}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigator.clipboard.writeText(content.title)}
                        className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                      >
                        <Copy className="w-4 h-4 text-muted-foreground" />
                      </button>
                      <button
                        onClick={() => {
                          const element = document.createElement("a");
                          const file = new Blob([content.title], { type: "text/plain" });
                          element.href = URL.createObjectURL(file);
                          element.download = `${content.title}.txt`;
                          document.body.appendChild(element);
                          element.click();
                          document.body.removeChild(element);
                        }}
                        className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                      >
                        <Download className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      )}

      {/* Content Analytics Section */}
      {activeTab === "analytics" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Content Generated", value: "247", trend: "+23 this week" },
              { label: "Words Written", value: "45.2K", trend: "+5.1K this week" },
              { label: "Templates Used", value: "18", trend: "5 favorites" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl p-6"
              >
                <h3 className="text-2xl font-heading font-bold text-foreground mb-1">
                  {stat.value}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                <div className="flex items-center gap-1 text-xs font-medium text-success">
                  <Zap className="w-3 h-3" />
                  {stat.trend}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* AI Settings Section */}
      {activeTab === "settings" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass-card rounded-2xl p-4 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
              AI Content Settings
            </h2>

            <div className="space-y-4 sm:space-y-6">
              {/* Creativity Level */}
              <div>
                <label className="block text-sm sm:text-base font-medium text-foreground mb-2 sm:mb-3">
                  Creativity Level
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={creativity}
                  onChange={(e) => setCreativity(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2">
                  <span>Conservative</span>
                  <span>Balanced</span>
                  <span>Creative</span>
                </div>
              </div>

              {/* Default Language */}
              <div>
                <label className="block text-sm sm:text-base font-medium text-foreground mb-1 sm:mb-2">
                  Default Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                  <option>Italian</option>
                </select>
              </div>

              {/* Auto-save Content */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 rounded-xl bg-secondary/30 gap-3 sm:gap-0">
                <div>
                  <h4 className="font-medium text-foreground mb-1">Auto-save Content</h4>
                  <p className="text-sm text-muted-foreground">Automatically save generated content</p>
                </div>
                <button
                  onClick={() => setAutoSave(!autoSave)}
                  className={`w-12 h-6 rounded-full relative transition-all shrink-0 ${autoSave ? "bg-primary" : "bg-secondary border border-border"
                    }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 rounded-full transition-all ${autoSave ? "right-1 bg-primary-foreground" : "left-1 bg-muted-foreground"
                      }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

      )}
    </DashboardLayout>
  );
};

export default ContentGenerator;