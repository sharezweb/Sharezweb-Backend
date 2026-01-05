import { motion } from "framer-motion";
import { Mic, Sparkles, Zap } from "lucide-react";

export const AIVisuals = () => {
  return (
    <div className="relative h-full flex flex-col justify-center items-center p-8">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-10 w-80 h-80 bg-primary/10 rounded-full blur-3xl"
        />
      </div>

      {/* Main AI visualization */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 text-center"
      >
        {/* Central AI icon */}
        <motion.div
          animate={{ 
            y: [0, -10, 0],
            boxShadow: [
              "0 0 20px rgba(255, 205, 0, 0.3)",
              "0 0 40px rgba(255, 205, 0, 0.5)",
              "0 0 20px rgba(255, 205, 0, 0.3)"
            ]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/30 to-primary/10 border border-primary/30 flex items-center justify-center mb-8"
        >
          <Mic className="w-12 h-12 text-primary" />
        </motion.div>

        {/* Floating icons */}
        <div className="absolute -inset-20">
          <motion.div
            animate={{ 
              x: [0, 20, 0],
              y: [0, -15, 0],
              rotate: [0, 10, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-1/4"
          >
            <div className="p-3 rounded-xl bg-card/80 border border-border/50">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
          </motion.div>

          <motion.div
            animate={{ 
              x: [0, -15, 0],
              y: [0, 20, 0],
              rotate: [0, -10, 0]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-10 right-1/4"
          >
            <div className="p-3 rounded-xl bg-card/80 border border-border/50">
              <Zap className="w-6 h-6 text-primary" />
            </div>
          </motion.div>
        </div>

        {/* Brand text */}
        <h2 className="text-3xl font-heading font-bold mb-4">
          <span className="gradient-text">SharezWeb</span>
          <span className="text-foreground">.cloud</span>
        </h2>
        <p className="text-muted-foreground max-w-xs mx-auto leading-relaxed">
          Build stunning websites using AI-powered voice commands. Design faster, smarter, better.
        </p>

        {/* Feature highlights */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 space-y-3"
        >
          {[
            "Voice-guided website creation",
            "AI-powered design suggestions",
            "Real-time collaboration"
          ].map((feature, index) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              {feature}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};
