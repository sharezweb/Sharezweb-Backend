import { motion, AnimatePresence } from "framer-motion";
import { X, TrendingUp, Users, Eye, Clock } from "lucide-react";

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  websiteName: string;
}

export function AnalyticsModal({ isOpen, onClose, websiteName }: AnalyticsModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative glass-card rounded-2xl p-6 w-full max-w-2xl mx-4"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-heading font-bold">Analytics - {websiteName}</h2>
              <button onClick={onClose} className="p-2 hover:bg-secondary rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-medium">Views</span>
                </div>
                <p className="text-2xl font-bold">12.5K</p>
                <p className="text-xs text-green-500">+15% this week</p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-purple-500" />
                  <span className="text-sm font-medium">Visitors</span>
                </div>
                <p className="text-2xl font-bold">8.2K</p>
                <p className="text-xs text-green-500">+8% this week</p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-medium">Avg. Time</span>
                </div>
                <p className="text-2xl font-bold">2m 45s</p>
                <p className="text-xs text-red-500">-5% this week</p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium">Bounce Rate</span>
                </div>
                <p className="text-2xl font-bold">32%</p>
                <p className="text-xs text-green-500">-12% this week</p>
              </div>
            </div>

            <div className="bg-secondary/50 rounded-xl p-4 mb-4">
              <h3 className="font-medium mb-3">Traffic Sources</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Direct</span>
                  <span className="text-sm font-medium">45%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Search</span>
                  <span className="text-sm font-medium">32%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Social</span>
                  <span className="text-sm font-medium">23%</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}