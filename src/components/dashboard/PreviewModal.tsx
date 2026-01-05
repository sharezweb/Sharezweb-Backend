import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Smartphone, Monitor, Tablet } from "lucide-react";
import { useState, useEffect } from "react";

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  websiteName: string;
  websiteUrl: string;
}

export function PreviewModal({
  isOpen,
  onClose,
  websiteName,
  websiteUrl,
}: PreviewModalProps) {
  const [viewMode, setViewMode] = useState<"desktop" | "tablet" | "mobile">("desktop");

  useEffect(() => {
    if (isOpen) setViewMode("desktop");
  }, [isOpen]);

  const viewModes = [
    { key: "desktop", icon: Monitor, width: "w-full sm:w-4/5" },
    { key: "tablet", icon: Tablet, width: "w-3/4 sm:w-3/5" },
    { key: "mobile", icon: Smartphone, width: "w-1/2 sm:w-1/3" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-2 sm:px-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative glass-card rounded-2xl bg-background w-full max-w-3xl sm:max-w-4xl mx-auto h-[90vh] sm:h-[80vh] p-4 sm:p-6 flex flex-col"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 mb-3 sm:mb-4">
              <div>
                <h2 className="text-lg sm:text-xl font-heading font-bold">
                  Preview - {websiteName}
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground truncate max-w-full">
                  {websiteUrl}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {viewModes.map((mode) => (
                  <button
                    key={mode.key}
                    onClick={() => setViewMode(mode.key as any)}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === mode.key
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-secondary"
                    }`}
                  >
                    <mode.icon className="w-4 h-4" />
                  </button>
                ))}
                <button
                  onClick={() => window.open(`https://${websiteUrl}`, "_blank")}
                  className="p-2 rounded-lg hover:bg-secondary"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="p-2 hover:bg-secondary rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Preview Frame */}
            <div className="flex justify-center flex-1 overflow-auto">
              <div
                className={`${viewModes.find((m) => m.key === viewMode)?.width} h-[400px] sm:h-full bg-white rounded-lg overflow-hidden`}
              >
                <iframe
                  src={`https://${websiteUrl}`}
                  className="w-full h-full border-0"
                  title={`Preview of ${websiteName}`}
                />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
