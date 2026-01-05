import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Send, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function VoiceCommandInput() {
  const [isListening, setIsListening] = useState(false);
  const [command, setCommand] = useState("");
  const [transcript, setTranscript] = useState("");

  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
      setTranscript("");
    } else {
      setIsListening(true);
      setTimeout(() => {
        setTranscript("Add a contact form to the footer...");
      }, 1500);
    }
  };

  const executeCommand = () => {
    const commandText = command || transcript;
    if (commandText.trim()) {
      console.log("Executing command:", commandText);
      setCommand("");
      setTranscript("");
      setIsListening(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-card rounded-2xl p-4 sm:p-6"
    >
      {/* Header */}
      <div className="flex items-start sm:items-center gap-3 mb-4 sm:mb-6">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-heading font-semibold text-base sm:text-lg text-foreground">
            AI Voice Builder
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Speak or type your command
          </p>
        </div>
      </div>

      {/* Voice Input Area */}
      <div className="relative mb-4">
        <AnimatePresence mode="wait">
          {isListening ? (
            <motion.div
              key="listening"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="flex flex-col items-center justify-center py-8 sm:py-12 rounded-xl bg-primary/10 border-2 border-primary/30 border-dashed"
            >
              {/* Waveform */}
              <div className="flex items-center gap-1 mb-3 sm:mb-4">
                {[...Array(7)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [10, 26, 10] }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                    className="w-1 bg-primary rounded-full"
                  />
                ))}
              </div>
              <p className="text-primary font-medium text-sm sm:text-base mb-1">
                Listening...
              </p>
              {transcript && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs sm:text-sm text-muted-foreground italic text-center px-4"
                >
                  "{transcript}"
                </motion.p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
            >
              <textarea
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                placeholder="Type your command or tap the mic..."
                className="w-full h-24 sm:h-32 p-3 sm:p-4 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:justify-between">
        <motion.button
          onClick={toggleListening}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={cn(
            "flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-xl font-medium transition-all",
            isListening
              ? "bg-destructive text-destructive-foreground"
              : "bg-primary/20 text-primary hover:bg-primary/30"
          )}
        >
          {isListening ? (
            <>
              <MicOff className="w-4 h-4 sm:w-5 sm:h-5" />
              Stop
            </>
          ) : (
            <>
              <Mic className="w-4 h-4 sm:w-5 sm:h-5" />
              Voice
            </>
          )}
        </motion.button>

        <motion.button
          onClick={executeCommand}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          disabled={!command.trim() && !transcript.trim()}
          className="flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="sm:hidden">Run</span>
          <span className="hidden sm:inline">Execute Command</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
