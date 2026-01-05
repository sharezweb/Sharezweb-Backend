import { motion } from "framer-motion";
import { Lightbulb, TrendingUp, AlertCircle, CheckCircle2, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Insight {
  id: string;
  type: "suggestion" | "improvement" | "warning" | "success";
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
}

const insights: Insight[] = [
  {
    id: "1",
    type: "improvement",
    title: "Optimize Hero Image",
    description: "Compress hero image to improve load time by 40%",
    priority: "high",
  },
  {
    id: "2",
    type: "suggestion",
    title: "Add Call-to-Action",
    description: "Your services page lacks a clear CTA button",
    priority: "medium",
  },
  {
    id: "3",
    type: "success",
    title: "SEO Score Improved",
    description: "Meta descriptions now optimized for all pages",
    priority: "low",
  },
  {
    id: "4",
    type: "warning",
    title: "Mobile Responsiveness",
    description: "Footer text overlaps on smaller screens",
    priority: "high",
  },
];

const typeConfig = {
  suggestion: { icon: Lightbulb, className: "bg-info/20 text-info" },
  improvement: { icon: TrendingUp, className: "bg-primary/20 text-primary" },
  warning: { icon: AlertCircle, className: "bg-warning/20 text-warning" },
  success: { icon: CheckCircle2, className: "bg-success/20 text-success" },
};

const priorityConfig = {
  high: "border-l-destructive",
  medium: "border-l-warning",
  low: "border-l-success",
};

export function AIInsightsPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-lg text-foreground">
              AI Insights
            </h3>
            <p className="text-xs text-muted-foreground">
              4 recommendations available
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {insights.map((insight, index) => {
          const config = typeConfig[insight.type];
          const Icon = config.icon;

          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ x: 4 }}
              className={cn(
                "flex items-center gap-3 p-4 rounded-xl bg-secondary/30 border-l-4 group transition-all hover:bg-secondary/50",
                priorityConfig[insight.priority]
              )}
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
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {insight.title}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {insight.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
