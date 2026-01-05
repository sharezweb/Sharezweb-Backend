import { motion, AnimatePresence } from "framer-motion";
import { X, Globe, Eye, BarChart3, Calendar, Users } from "lucide-react";

interface ViewDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  websiteName: string;
  websiteUrl: string;
  status: string;
  traffic: string;
}

export function ViewDetailsModal({ isOpen, onClose, websiteName, websiteUrl, status, traffic }: ViewDetailsModalProps) {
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
            className="relative glass-card rounded-2xl p-6 w-full max-w-lg mx-4"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-heading font-bold">Website Details</h2>
              <button onClick={onClose} className="p-2 hover:bg-secondary rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-xl">
                <Globe className="w-8 h-8 text-primary" />
                <div>
                  <h3 className="font-semibold">{websiteName}</h3>
                  <p className="text-sm text-muted-foreground">{websiteUrl}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-secondary/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-medium">Traffic</span>
                  </div>
                  <p className="text-lg font-bold">{traffic}</p>
                </div>
                <div className="p-4 bg-secondary/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium">Status</span>
                  </div>
                  <p className="text-lg font-bold capitalize">{status}</p>
                </div>
              </div>

              <div className="p-4 bg-secondary/50 rounded-xl">
                <h4 className="font-medium mb-2">Recent Activity</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• Last updated 2 hours ago</p>
                  <p>• 15 new visitors today</p>
                  <p>• Performance score: 95/100</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}