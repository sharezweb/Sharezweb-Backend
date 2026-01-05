import { motion, AnimatePresence } from "framer-motion";
import { X, Globe, Palette, Code, Zap } from "lucide-react";
import { useState, useEffect } from "react";

interface CreateWebsiteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateWebsiteModal({ isOpen, onClose }: CreateWebsiteModalProps) {
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [websiteName, setWebsiteName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (isOpen) {
      setSelectedTemplate("");
      setWebsiteName("");
      setDescription("");
    }
  }, [isOpen]);

  const templates = [
    { name: "Business", icon: Globe, color: "bg-blue-500" },
    { name: "Portfolio", icon: Palette, color: "bg-purple-500" },
    { name: "E-commerce", icon: Code, color: "bg-green-500" },
    { name: "Blog", icon: Zap, color: "bg-orange-500" },
  ];

  const handleCreate = () => {
    if (websiteName && selectedTemplate) {
      console.log("Creating website:", { websiteName, description, selectedTemplate });
      onClose();
    }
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
            className="relative glass-card rounded-2xl bg-background w-full max-w-md mx-auto p-4 sm:p-6 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-heading font-bold">Create Website</h2>
              <button onClick={onClose} className="p-2 hover:bg-secondary rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Website Info */}
            <div className="space-y-3 sm:space-y-4 mb-6">
              <input
                type="text"
                placeholder="Website name"
                value={websiteName}
                onChange={(e) => setWebsiteName(e.target.value)}
                className="w-full px-3 py-2 sm:px-3 sm:py-3 rounded-xl bg-secondary border border-border focus:ring-2 focus:ring-primary/50 outline-none text-sm sm:text-base"
              />
              <textarea
                placeholder="Describe your website..."
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 sm:px-3 sm:py-3 rounded-xl bg-secondary border border-border focus:ring-2 focus:ring-primary/50 outline-none resize-none text-sm sm:text-base"
              />
            </div>

            {/* Templates */}
            <div className="mb-6">
              <h3 className="text-sm font-medium mb-2 sm:mb-3">Choose Template</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {templates.map((template) => (
                  <button
                    key={template.name}
                    onClick={() => setSelectedTemplate(template.name)}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-colors w-full ${
                      selectedTemplate === template.name
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary hover:bg-secondary/80"
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${template.color}`}>
                      <template.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium truncate">{template.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Create Button */}
            <button
              onClick={handleCreate}
              disabled={!websiteName || !selectedTemplate}
              className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Website
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
