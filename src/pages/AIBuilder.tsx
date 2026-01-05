import { motion } from "framer-motion";
import { useState } from "react";
import { Wand2, Mic, MicOff, Play, Pause, RotateCcw, Layers, Type, Image, Grid3X3 } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { VoiceCommandInput } from "@/components/dashboard/VoiceCommandInput";
import { cn } from "@/lib/utils";

const sections = [
  { id: "hero", name: "Hero Section", type: "hero" },
  { id: "features", name: "Features Grid", type: "grid" },
  { id: "testimonials", name: "Testimonials", type: "carousel" },
  { id: "cta", name: "Call to Action", type: "cta" },
];

const components = [
  { icon: Type, label: "Text Block" },
  { icon: Image, label: "Image" },
  { icon: Grid3X3, label: "Grid" },
  { icon: Layers, label: "Container" },
];

const AIBuilder = () => {
  const [isBuilding, setIsBuilding] = useState(false);
  const [activeSections, setActiveSections] = useState(["hero", "features"]);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"desktop" | "tablet" | "mobile">("desktop");

  const handleReset = () => {
    setActiveSections(["hero"]);
    setIsBuilding(false);
    setSelectedComponent(null);
  };

  const handleComponentSelect = (component: string) => {
    setSelectedComponent(component);
    console.log('Selected component:', component);
  };

  const handleViewModeChange = (mode: "desktop" | "tablet" | "mobile") => {
    setViewMode(mode);
  };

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
              AI Website Builder
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Build stunning websites with voice commands and AI assistance
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleReset}
              className="flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-secondary text-foreground font-medium text-sm sm:text-base"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsBuilding(!isBuilding)}
              className={cn(
                "flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl font-medium transition-all text-sm sm:text-base",
                isBuilding
                  ? "bg-destructive text-destructive-foreground"
                  : "bg-primary text-primary-foreground glow-primary"
              )}
            >
              {isBuilding ? (
                <>
                  <Pause className="w-4 h-4" />
                  Stop Building
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Start Building
                </>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Left Panel - Components */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-4 lg:p-6"
        >
          <h3 className="font-heading font-semibold text-base lg:text-lg text-foreground mb-4">
            Components
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2 lg:gap-3">
            {components.map((component, index) => {
              const Icon = component.icon;
              return (
                <motion.button
                  key={component.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleComponentSelect(component.label)}
                  className={`flex flex-col items-center gap-1 lg:gap-2 p-2 lg:p-4 rounded-xl transition-colors cursor-pointer ${selectedComponent === component.label
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary/50 hover:bg-secondary'
                    }`}
                >
                  <Icon className={`w-5 h-5 lg:w-6 lg:h-6 ${selectedComponent === component.label ? 'text-primary-foreground' : 'text-primary'
                    }`} />
                  <span className={`text-xs ${selectedComponent === component.label ? 'text-primary-foreground' : 'text-muted-foreground'
                    }`}>{component.label}</span>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-4 lg:mt-6 pt-4 lg:pt-6 border-t border-border">
            <h4 className="font-medium text-sm text-foreground mb-3">Sections</h4>
            <div className="space-y-2">
              {sections.map((section) => (
                <motion.div
                  key={section.id}
                  whileHover={{ x: 4 }}
                  className={cn(
                    "flex items-center justify-between p-2 lg:p-3 rounded-xl cursor-pointer transition-colors",
                    activeSections.includes(section.id)
                      ? "bg-primary/20 text-primary"
                      : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                  )}
                  onClick={() => {
                    if (activeSections.includes(section.id)) {
                      setActiveSections(activeSections.filter((s) => s !== section.id));
                    } else {
                      setActiveSections([...activeSections, section.id]);
                    }
                  }}
                >
                  <span className="text-sm">{section.name}</span>
                  <Layers className="w-4 h-4" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Center - Builder Canvas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-card rounded-2xl p-4 lg:p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2 sm:gap-0">
            <h3 className="font-heading font-semibold text-base lg:text-lg text-foreground">
              Builder Canvas
            </h3>
            <div className="flex flex-wrap items-center gap-1 lg:gap-2">
              <button
                onClick={() => handleViewModeChange("desktop")}
                className={`px-2 lg:px-3 py-1.5 rounded-lg text-xs sm:text-sm transition-colors ${viewMode === "desktop"
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
              >
                Desktop
              </button>
              <button
                onClick={() => handleViewModeChange("tablet")}
                className={`px-2 lg:px-3 py-1.5 rounded-lg text-xs sm:text-sm transition-colors ${viewMode === "tablet"
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
              >
                Tablet
              </button>
              <button
                onClick={() => handleViewModeChange("mobile")}
                className={`px-2 lg:px-3 py-1.5 rounded-lg text-xs sm:text-sm transition-colors ${viewMode === "mobile"
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
              >
                Mobile
              </button>
            </div>
          </div>

          {/* Canvas Preview */}
          <div className={`relative h-96 lg:h-5/6 bg-background rounded-xl border border-border overflow-y-auto transition-all ${viewMode === "tablet" ? "mx-4 lg:mx-8" : viewMode === "mobile" ? "mx-8 lg:mx-16" : ""
            }`}>
            {/* Simulated Website Preview */}
            <div className="absolute inset-0 p-2 lg:p-4">
              {/* Hero Section */}
              {activeSections.includes("hero") && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-2 lg:mb-4 p-3 lg:p-6 rounded-lg bg-gradient-to-r from-primary/20 to-secondary border border-border"
                >
                  <div className="w-32 h-4 bg-primary/30 rounded mb-2" />
                  <div className="w-48 h-3 bg-muted rounded mb-4" />
                  <div className="w-24 h-8 bg-primary rounded-lg" />
                </motion.div>
              )}

              {/* Features Grid */}
              {activeSections.includes("features") && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2 lg:gap-3 mb-2 lg:mb-4"
                >
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="p-2 lg:p-4 rounded-lg bg-card border border-border">
                      <div className="w-8 h-8 bg-primary/20 rounded-lg mb-2" />
                      <div className="w-full h-2 bg-muted rounded mb-1" />
                      <div className="w-3/4 h-2 bg-muted/50 rounded" />
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Testimonials */}
              {activeSections.includes("testimonials") && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-2 lg:mb-4 p-3 lg:p-6 rounded-lg bg-card border border-border"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-full" />
                    <div className="flex-1">
                      <div className="w-32 h-3 bg-muted rounded mb-2" />
                      <div className="w-48 h-2 bg-muted/50 rounded" />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Call to Action */}
              {activeSections.includes("cta") && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mb-2 lg:mb-4 p-3 lg:p-6 rounded-lg bg-gradient-to-r from-secondary to-primary/20 border border-border text-center"
                >
                  <div className="w-40 h-4 bg-primary/30 rounded mx-auto mb-3" />
                  <div className="w-32 h-3 bg-muted rounded mx-auto mb-4" />
                  <div className="w-28 h-8 bg-primary rounded-lg mx-auto" />
                </motion.div>
              )}

              {/* Selected Component Indicator */}
              {selectedComponent && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute top-4 right-4 px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium"
                >
                  Selected: {selectedComponent}
                </motion.div>
              )}

              {/* Building Animation */}
              {isBuilding && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center"
                >
                  <div className="text-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-4"
                    >
                      <Wand2 className="w-6 h-6 text-primary" />
                    </motion.div>
                    <p className="text-sm text-foreground font-medium">AI is building...</p>
                    <p className="text-xs text-muted-foreground mt-1">Processing your command</p>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Voice Commands Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3 space-y-4 lg:space-y-6"
        >
          <VoiceCommandInput />
        </motion.div>

        {/* Recent Commands */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3"
        >
          <div className="glass-card rounded-2xl p-4 lg:p-6">
            <h3 className="font-heading font-semibold text-base lg:text-lg text-foreground mb-4">
              Recent Commands
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-3">
              {[
                "Add hero section with gradient",
                "Create three feature cards",
                "Add testimonial carousel",
                "Add footer section with gradient",
              ].map((command, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-2 lg:gap-3 p-2 lg:p-3 rounded-xl bg-secondary/50"
                >
                  <Mic className="w-3 h-3 lg:w-4 lg:h-4 text-primary shrink-0" />
                  <p className="text-xs lg:text-sm text-muted-foreground truncate">"{command}"</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default AIBuilder;
