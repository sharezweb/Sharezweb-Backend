import { motion } from "framer-motion";
import { Globe, Eye, BarChart3, Pencil, ExternalLink, MoreVertical } from "lucide-react";
import { useState } from "react";
import { EditWebsiteModal } from "@/components/dashboard/EditWebsiteModal";
import { ViewDetailsModal } from "@/components/dashboard/ViewDetailsModal";
import { AnalyticsModal } from "@/components/dashboard/AnalyticsModal";
import { PreviewModal } from "@/components/dashboard/PreviewModal";
import { cn } from "@/lib/utils";

interface WebsiteCardProps {
  name: string;
  url: string;
  status: "live" | "draft" | "maintenance";
  traffic: string;
  thumbnail?: string;
  delay?: number;
}

export function WebsiteCard({
  name,
  url,
  status,
  traffic,
  thumbnail,
  delay = 0,
}: WebsiteCardProps) {
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const statusConfig = {
    live: { label: "Live", className: "bg-success/20 text-success" },
    draft: { label: "Draft", className: "bg-warning/20 text-warning" },
    maintenance: { label: "Maintenance", className: "bg-info/20 text-info" },
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay / 1000, duration: 0.4 }}
        whileHover={{ y: -6, scale: 1.02 }}
        className="glass-card rounded-2xl overflow-hidden group cursor-pointer flex flex-col"
      >
        {/* Thumbnail */}
        <div className="relative h-32 sm:h-40 bg-secondary overflow-hidden">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary">
              <Globe className="w-10 h-10 sm:w-12 sm:h-12 text-primary/50" />
            </div>
          )}

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowEditModal(true)}
              className="p-2 sm:p-3 rounded-xl bg-primary text-primary-foreground"
            >
              <Pencil className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowPreviewModal(true)}
              className="p-2 sm:p-3 rounded-xl bg-secondary text-foreground"
            >
              <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAnalyticsModal(true)}
              className="p-2 sm:p-3 rounded-xl bg-secondary text-foreground"
            >
              <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
          </div>

          {/* Status badge */}
          <div
            className={cn(
              "absolute top-2 sm:top-3 left-2 sm:left-3 px-2 sm:px-2.5 py-1 rounded-lg text-xs font-medium",
              statusConfig[status].className
            )}
          >
            {statusConfig[status].label}
          </div>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-4 flex flex-col flex-1">
          <div className="flex items-start justify-between mb-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-heading font-semibold text-foreground mb-1 text-sm sm:text-base truncate">
                {name}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1 truncate">
                <ExternalLink className="w-3 h-3 shrink-0" />
                <span className="truncate">{url}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
              <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{traffic} visitors</span>
            </div>
            <button
              onClick={() => setShowViewModal(true)}
              className="text-xs sm:text-sm text-primary font-medium hover:underline"
            >
              View Details
            </button>
          </div>
        </div>
      </motion.div>

      <EditWebsiteModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        websiteName={name}
        websiteUrl={url}
      />
      <ViewDetailsModal
        isOpen={showViewModal}
        onClose={() => setShowViewModal(false)}
        websiteName={name}
        websiteUrl={url}
        status={status}
        traffic={traffic}
      />
      <AnalyticsModal
        isOpen={showAnalyticsModal}
        onClose={() => setShowAnalyticsModal(false)}
        websiteName={name}
      />
      <PreviewModal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        websiteName={name}
        websiteUrl={url}
      />
    </>
  );
}
