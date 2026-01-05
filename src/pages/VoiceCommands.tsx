import { motion } from "framer-motion";
import { useState } from "react";
import {
  Mic,
  MicOff,
  Volume2,
  Settings,
  Play,
  Pause,
  WavesIcon,
  RotateCcw,
  Zap,
  MessageSquare,
  Brain,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { cn } from "@/lib/utils";

const voiceCommands = [
  { command: "Create a new website", description: "Starts the AI website builder", status: "active" },
  { command: "Show analytics", description: "Opens the analytics dashboard", status: "active" },
  { command: "Generate content", description: "Opens content generation tools", status: "active" },
  { command: "Save changes", description: "Saves current work progress", status: "active" },
  { command: "Export website", description: "Exports the current website", status: "inactive" },
];

const voiceSettings = [
  { label: "Voice Recognition", enabled: true, description: "Enable voice command detection" },
  { label: "Voice Feedback", enabled: false, description: "AI responds with voice confirmations" },
  { label: "Continuous Listening", enabled: true, description: "Always listen for wake word" },
  { label: "Noise Cancellation", enabled: true, description: "Filter background noise" },
];

const recentCommands = [
  { command: "Create homepage", time: "2 minutes ago", success: true },
  { command: "Add contact form", time: "5 minutes ago", success: true },
  { command: "Change theme color", time: "8 minutes ago", success: false },
  { command: "Generate blog post", time: "12 minutes ago", success: true },
];

const VoiceCommands = () => {
  const [isListening, setIsListening] = useState(false);
  const [activeTab, setActiveTab] = useState("commands");
  const [voiceSettings, setVoiceSettings] = useState([
    { label: "Voice Recognition", enabled: true, description: "Enable voice command detection" },
    { label: "Voice Feedback", enabled: false, description: "AI responds with voice confirmations" },
    { label: "Continuous Listening", enabled: true, description: "Always listen for wake word" },
    { label: "Noise Cancellation", enabled: true, description: "Filter background noise" },
  ]);
  const [sensitivity, setSensitivity] = useState(75);
  const [isTraining, setIsTraining] = useState(false);

  const toggleSetting = (index: number) => {
    const newSettings = [...voiceSettings];
    newSettings[index].enabled = !newSettings[index].enabled;
    setVoiceSettings(newSettings);
  };

  const startTraining = () => {
    setIsTraining(true);
    setTimeout(() => setIsTraining(false), 3000);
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
              Voice Commands
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Control your AI builder with natural voice commands
            </p>
          </div>

          {/* Voice Status */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsListening(!isListening)}
            className={cn(
              "flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 rounded-2xl font-medium transition-all text-sm sm:text-base",
              isListening
                ? "bg-success/20 text-success border border-success/30"
                : "bg-secondary text-foreground border border-border"
            )}
          >
            {isListening ? (
              <>
                <WavesIcon className="w-5 h-5 animate-pulse" />
                Listening...
              </>
            ) : (
              <>
                <MicOff className="w-5 h-5" />
                Start Listening
              </>
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-1 sm:gap-2 bg-secondary/50 p-1 rounded-xl mb-8 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {[
          { id: "commands", label: "Available Commands", shortLabel: "Commands", icon: MessageSquare },
          { id: "settings", label: "Voice Settings", shortLabel: "Settings", icon: Settings },
          { id: "training", label: "Voice Training", shortLabel: "Training", icon: Brain },
          { id: "history", label: "Command History", shortLabel: "History", icon: RotateCcw },
          { id: "performance", label: "Recognition Stats", shortLabel: "Stats", icon: Zap },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap flex-shrink-0",
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Available Commands Section */}
      {activeTab === "commands" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass-card rounded-2xl p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
              Available Voice Commands
            </h2>
            <div className="space-y-4">
              {voiceCommands.map((cmd, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 rounded-xl bg-secondary/30 border border-border gap-2 sm:gap-0"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground text-sm sm:text-base">"{cmd.command}"</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">{cmd.description}</p>
                    </div>
                  </div>
                  <div className={cn(
                    "px-2 sm:px-3 py-1 rounded-lg text-xs font-medium self-start sm:self-auto",
                    cmd.status === "active"
                      ? "bg-success/20 text-success"
                      : "bg-muted/20 text-muted-foreground"
                  )}>
                    {cmd.status}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Voice Settings Section */}
      {activeTab === "settings" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass-card rounded-2xl p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
              Voice Recognition Settings
            </h2>
            <div className="space-y-6">
              {voiceSettings.map((setting, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 rounded-xl bg-secondary/30 gap-3 sm:gap-0"
                >
                  <div>
                    <h4 className="font-medium text-foreground mb-1 text-sm sm:text-base">{setting.label}</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">{setting.description}</p>
                  </div>
                  <button
                    onClick={() => toggleSetting(index)}
                    className={cn(
                      "w-12 h-6 rounded-full relative transition-all",
                      setting.enabled ? "bg-primary" : "bg-secondary border border-border"
                    )}
                  >
                    <div
                      className={cn(
                        "absolute top-1 w-4 h-4 rounded-full transition-all",
                        setting.enabled
                          ? "right-1 bg-primary-foreground"
                          : "left-1 bg-muted-foreground"
                      )}
                    />
                  </button>
                </motion.div>
              ))}

              <div className="pt-4 border-t border-border">
                <label className="block text-sm font-medium text-foreground mb-3">
                  Voice Sensitivity
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sensitivity}
                  onChange={(e) => setSensitivity(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>Low</span>
                  <span>High</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Voice Training Section */}
      {activeTab === "training" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass-card rounded-2xl p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
              Voice Training & Calibration
            </h2>
            <div className="text-center py-6 sm:py-8">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Mic className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">
                Train Your Voice Profile
              </h3>
              <p className="text-muted-foreground mb-4 sm:mb-6 max-w-md mx-auto text-sm sm:text-base px-4">
                Improve recognition accuracy by training the AI with your voice patterns
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startTraining}
                disabled={isTraining}
                className="px-6 sm:px-8 py-3 rounded-xl bg-primary text-primary-foreground font-medium disabled:opacity-50 text-sm sm:text-base"
              >
                {isTraining ? "Training..." : "Start Training Session"}
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Command History Section */}
      {activeTab === "history" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass-card rounded-2xl p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
              Recent Voice Commands
            </h2>
            <div className="space-y-3">
              {recentCommands.map((cmd, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 rounded-xl bg-secondary/30 gap-2 sm:gap-0"
                >
                  <div className="flex items-center gap-3">
                    {cmd.success ? (
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-success shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-destructive shrink-0" />
                    )}
                    <div>
                      <p className="font-medium text-foreground text-sm sm:text-base">"{cmd.command}"</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">{cmd.time}</p>
                    </div>
                  </div>
                  <div className={cn(
                    "px-2 sm:px-3 py-1 rounded-lg text-xs font-medium self-start sm:self-auto",
                    cmd.success
                      ? "bg-success/20 text-success"
                      : "bg-destructive/20 text-destructive"
                  )}>
                    {cmd.success ? "Success" : "Failed"}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Recognition Stats Section */}
      {activeTab === "performance" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              { label: "Recognition Accuracy", value: "94.2%", trend: "+2.1%" },
              { label: "Commands Today", value: "47", trend: "+12" },
              { label: "Response Time", value: "0.8s", trend: "-0.2s" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl p-4 sm:p-6"
              >
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground mb-1">
                  {stat.value}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-2">{stat.label}</p>
                <div className="flex items-center gap-1 text-xs font-medium text-success">
                  <Zap className="w-3 h-3" />
                  {stat.trend}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </DashboardLayout>
  );
};

export default VoiceCommands;