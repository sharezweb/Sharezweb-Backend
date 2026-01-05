import { motion } from "framer-motion";
import { Globe, Plus, Filter, Search, Grid, List, Pencil, Eye } from "lucide-react";
import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { WebsiteCard } from "@/components/dashboard/WebsiteCard";
import { CreateWebsiteModal } from "@/components/dashboard/CreateWebsiteModal";
import { EditWebsiteModal } from "@/components/dashboard/EditWebsiteModal";
import { PreviewModal } from "@/components/dashboard/PreviewModal";
import { cn } from "@/lib/utils";

const websites = [
  { name: "Tech Startup", url: "techstartup.com", status: "live" as const, traffic: "12.5K" },
  { name: "E-Commerce Store", url: "mystore.io", status: "live" as const, traffic: "8.2K" },
  { name: "Portfolio Site", url: "portfolio.dev", status: "draft" as const, traffic: "0" },
  { name: "Blog Platform", url: "myblog.com", status: "maintenance" as const, traffic: "3.1K" },
  { name: "Agency Website", url: "agency.co", status: "live" as const, traffic: "5.7K" },
  { name: "SaaS Dashboard", url: "saas-app.io", status: "live" as const, traffic: "15.3K" },
  { name: "Landing Page", url: "landing.page", status: "draft" as const, traffic: "0" },
  { name: "Documentation", url: "docs.example.com", status: "live" as const, traffic: "2.1K" },
];

const Websites = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filter, setFilter] = useState<"all" | "live" | "draft" | "maintenance">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedWebsite, setSelectedWebsite] = useState<any>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const filteredWebsites = websites.filter((website) => {
    const matchesFilter = filter === "all" ? true : website.status === filter;
    const matchesSearch = website.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      website.url.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleCreateWebsite = () => {
    setShowCreateModal(true);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleListEdit = (website: any) => {
    setSelectedWebsite(website);
    setShowEditModal(true);
  };

  const handleListPreview = (website: any) => {
    setSelectedWebsite(website);
    setShowPreviewModal(true);
  };

  return (
    <DashboardLayout>
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 sm:mb-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2">
              My Websites
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Manage all your AI-built websites in one place
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCreateWebsite}
            className="flex items-center justify-center w-full sm:w-auto gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-primary text-primary-foreground font-medium glow-primary text-sm sm:text-base"
          >
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
            Create Website
          </motion.button>
        </div>
      </motion.div>

      {/* Filters & Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-2xl p-3 sm:p-4 mb-4 sm:mb-6 flex flex-col gap-3 sm:gap-4"
      >
        {/* Search */}
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search websites..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
          {/* Filter Tabs */}
          <div className="flex items-center gap-1 sm:gap-2 bg-secondary/50 p-1 rounded-xl overflow-x-auto">
            {(["all", "live", "draft", "maintenance"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={cn(
                  "px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all capitalize whitespace-nowrap",
                  filter === status
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {status}
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 bg-secondary/50 p-1 rounded-xl">
            <button
              onClick={() => setViewMode("grid")}
              className={cn(
                "p-2 rounded-lg transition-all",
                viewMode === "grid"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "p-2 rounded-lg transition-all",
                viewMode === "list"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Websites Grid/List */}
      <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4" : "space-y-3 sm:space-y-4"}>
        {filteredWebsites.map((website, index) => (
          viewMode === "grid" ? (
            <WebsiteCard key={website.name} {...website} delay={index * 50} />
          ) : (
            <motion.div
              key={website.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 50 / 1000 }}
              className="glass-card rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-primary/20 to-secondary rounded-xl flex items-center justify-center">
                <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-primary/50" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-semibold text-foreground text-sm sm:text-base truncate">{website.name}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground truncate">{website.url}</p>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
                <div className="text-left sm:text-right">
                  <p className="text-xs sm:text-sm font-medium">{website.traffic} visitors</p>
                  <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${website.status === 'live' ? 'bg-success/20 text-success' :
                      website.status === 'draft' ? 'bg-warning/20 text-warning' :
                        'bg-info/20 text-info'
                    }`}>
                    {website.status}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleListEdit(website)}
                    className="p-2 rounded-lg bg-primary text-primary-foreground"
                  >
                    <Pencil className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                  <button
                    onClick={() => handleListPreview(website)}
                    className="p-2 rounded-lg bg-secondary text-foreground"
                  >
                    <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )
        ))}
      </div>

      {/* Empty State */}
      {filteredWebsites.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card rounded-2xl p-12 text-center"
        >
          <Globe className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
            No websites found
          </h3>
          <p className="text-muted-foreground mb-6">
            No websites match your current filter criteria
          </p>
          <button
            onClick={() => setFilter("all")}
            className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium"
          >
            Show All Websites
          </button>
        </motion.div>
      )}

      <CreateWebsiteModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />

      {selectedWebsite && (
        <>
          <EditWebsiteModal
            isOpen={showEditModal}
            onClose={() => setShowEditModal(false)}
            websiteName={selectedWebsite.name}
            websiteUrl={selectedWebsite.url}
          />
          <PreviewModal
            isOpen={showPreviewModal}
            onClose={() => setShowPreviewModal(false)}
            websiteName={selectedWebsite.name}
            websiteUrl={selectedWebsite.url}
          />
        </>
      )}
    </DashboardLayout>
  );
};

export default Websites;
