import { motion } from "framer-motion";
import { Mic, Wand2, Zap, FileText, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActivityItem {
  id: string;
  type: "voice" | "ai" | "optimization" | "content";
  message: string;
  timestamp: string;
}

const activities: ActivityItem[] = [
  {
    id: "1",
    type: "voice",
    message: '"Add a hero section with gradient background"',
    timestamp: "2 min ago",
  },
  {
    id: "2",
    type: "ai",
    message: "AI generated new testimonials section",
    timestamp: "15 min ago",
  },
  {
    id: "3",
    type: "optimization",
    message: "Performance score improved to 95%",
    timestamp: "1 hour ago",
  },
  {
    id: "4",
    type: "content",
    message: "New blog post draft created",
    timestamp: "2 hours ago",
  },
  {
    id: "5",
    type: "voice",
    message: '"Change the color scheme to dark mode"',
    timestamp: "3 hours ago",
  },
];

const typeConfig = {
  voice: { icon: Mic, className: "bg-primary/20 text-primary" },
  ai: { icon: Wand2, className: "bg-info/20 text-info" },
  optimization: { icon: Zap, className: "bg-success/20 text-success" },
  content: { icon: FileText, className: "bg-warning/20 text-warning" },
};

export function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-card rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading font-semibold text-lg text-foreground">
          Recent Activity
        </h3>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => {
          const config = typeConfig[activity.type];
          const Icon = config.icon;

          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-color group"
            >
              <div
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                  config.className
                )}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground group-hover:text-primary transition-colors truncate">
                  {activity.message}
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3" />
                  {activity.timestamp}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
