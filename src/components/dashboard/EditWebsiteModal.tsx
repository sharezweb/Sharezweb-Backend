import { motion, AnimatePresence } from "framer-motion";
import { X, Save, Eye } from "lucide-react";
import { useState, useEffect } from "react";

interface EditWebsiteModalProps {
  isOpen: boolean;
  onClose: () => void;
  websiteName: string;
  websiteUrl: string;
}

export function EditWebsiteModal({
  isOpen,
  onClose,
  websiteName,
  websiteUrl,
}: EditWebsiteModalProps) {
  const [name, setName] = useState(websiteName);
  const [url, setUrl] = useState(websiteUrl);
  const [description, setDescription] = useState("");

  useEffect(() => {
    setName(websiteName);
    setUrl(websiteUrl);
    setDescription("");
  }, [websiteName, websiteUrl, isOpen]);

  const handleSave = () => {
    console.log("Saving website:", { name, url, description });
    onClose();
  };

  const handlePreview = () => {
    window.open(`https://${url}`, "_blank");
  };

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
            className="relative glass-card rounded-2xl bg-background w-full max-w-md mx-auto p-4 sm:p-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-heading font-bold">
                Edit Website
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-secondary rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
              <div>
                <label className="block text-sm font-medium mb-1 sm:mb-2">
                  Website Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 sm:px-3 sm:py-3 rounded-xl bg-secondary border border-border focus:ring-2 focus:ring-primary/50 outline-none text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 sm:mb-2">
                  Domain
                </label>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full px-3 py-2 sm:px-3 sm:py-3 rounded-xl bg-secondary border border-border focus:ring-2 focus:ring-primary/50 outline-none text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 sm:mb-2">
                  Description
                </label>
                <textarea
                  placeholder="Update description..."
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 sm:px-3 sm:py-3 rounded-xl bg-secondary border border-border focus:ring-2 focus:ring-primary/50 outline-none resize-none text-sm sm:text-base"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleSave}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 sm:py-3 bg-primary text-primary-foreground rounded-xl font-medium"
              >
                <Save className="w-4 h-4" />
                Save
              </button>
              <button
                onClick={handlePreview}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 sm:py-3 bg-secondary text-foreground rounded-xl font-medium"
              >
                <Eye className="w-4 h-4" />
                Preview
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
