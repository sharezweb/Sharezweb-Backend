import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User, Building2, Briefcase, Mic, Globe, ShoppingBag, FileText, Layout } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import logo from '/src/assets/logo.svg'

const userTypes = [
  {
    id: "creator",
    icon: User,
    title: "Creator",
    description: "Build personal websites, portfolios, or blogs",
  },
  {
    id: "agency",
    icon: Building2,
    title: "Agency",
    description: "Create websites for multiple clients",
  },
  {
    id: "enterprise",
    icon: Briefcase,
    title: "Enterprise",
    description: "Large-scale web development needs",
  },
];

const websiteTypes = [
  { id: "portfolio", icon: Layout, title: "Portfolio" },
  { id: "ecommerce", icon: ShoppingBag, title: "E-Commerce" },
  { id: "blog", icon: FileText, title: "Blog" },
  { id: "landing", icon: Globe, title: "Landing Page" },
];

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    userType: "",
    voiceEnabled: true,
    websiteType: "",
  });

  const handleComplete = () => {
    toast({
      title: "You're all set!",
      description: "Welcome to SharezWeb.cloud",
    });
    navigate("/dashboard");
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-heading font-bold text-foreground mb-2">
                What best describes you?
              </h2>
              <p className="text-muted-foreground">
                This helps us personalize your experience
              </p>
            </div>

            <div className="grid gap-4">
              {userTypes.map((type) => (
                <motion.div
                  key={type.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelections({ ...selections, userType: type.id })}
                  className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 ${
                    selections.userType === type.id
                      ? "border-primary bg-primary/10 shadow-[0_0_20px_rgba(255,205,0,0.2)]"
                      : "border-border/50 bg-secondary/30 hover:border-border"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl transition-colors ${
                        selections.userType === type.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      <type.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">{type.title}</h3>
                      <p className="text-sm text-muted-foreground">{type.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-heading font-bold text-foreground mb-2">
                Enable Voice-Guided Design?
              </h2>
              <p className="text-muted-foreground">
                Build websites using voice commands powered by AI
              </p>
            </div>

            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/30 to-primary/10 border border-primary/30 flex items-center justify-center"
            >
              <Mic
                className={`w-12 h-12 transition-colors ${
                  selections.voiceEnabled ? "text-primary" : "text-muted-foreground"
                }`}
              />
            </motion.div>

            <div className="flex justify-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant={selections.voiceEnabled ? "glow" : "outline"}
                  onClick={() => setSelections({ ...selections, voiceEnabled: true })}
                >
                  Enable Voice
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant={!selections.voiceEnabled ? "secondary" : "outline"}
                  onClick={() => setSelections({ ...selections, voiceEnabled: false })}
                >
                  Maybe Later
                </Button>
              </motion.div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-heading font-bold text-foreground mb-2">
                What would you like to build first?
              </h2>
              <p className="text-muted-foreground">
                Select your first website type
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {websiteTypes.map((type) => (
                <motion.div
                  key={type.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelections({ ...selections, websiteType: type.id })}
                  className={`p-6 rounded-xl border cursor-pointer transition-all duration-300 text-center ${
                    selections.websiteType === type.id
                      ? "border-primary bg-primary/10 shadow-[0_0_20px_rgba(255,205,0,0.2)]"
                      : "border-border/50 bg-secondary/30 hover:border-border"
                  }`}
                >
                  <div
                    className={`mx-auto w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-colors ${
                      selections.websiteType === type.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    <type.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-medium text-foreground">{type.title}</h3>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-2 sm:p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-5xl min-h-[600px] bg-card shadow-2xl overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row min-h-full">
          {/* Left side - Enhanced Design */}
          <div className="lg:w-1/2 bg-gradient-to-b from-gray-900/90 to-gray-800/90 p-6 sm:p-8 lg:p-12 flex flex-col justify-center items-center text-center relative overflow-hidden min-h-[300px] lg:min-h-full">
            {/* Bottom gradient overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-primary/40 via-primary/30 to-transparent opacity-80" />
            
            {/* Animated wave layers */}
            <div className="absolute bottom-0 left-0 right-0 h-32">
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"
                style={{
                  clipPath: 'polygon(0% 100%, 10% 85%, 25% 90%, 40% 75%, 55% 85%, 70% 70%, 85% 80%, 100% 65%, 100% 100%)'
                }}
                animate={{
                  clipPath: [
                    'polygon(0% 100%, 10% 85%, 25% 90%, 40% 75%, 55% 85%, 70% 70%, 85% 80%, 100% 65%, 100% 100%)',
                    'polygon(0% 100%, 15% 80%, 30% 85%, 45% 70%, 60% 80%, 75% 65%, 90% 75%, 100% 60%, 100% 100%)',
                    'polygon(0% 100%, 8% 90%, 22% 85%, 38% 80%, 52% 75%, 68% 80%, 82% 70%, 98% 75%, 100% 100%)'
                  ]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-primary/25 to-transparent"
                style={{
                  clipPath: 'polygon(0% 100%, 15% 80%, 30% 85%, 45% 70%, 60% 80%, 75% 65%, 90% 75%, 100% 60%, 100% 100%)'
                }}
                animate={{
                  clipPath: [
                    'polygon(0% 100%, 15% 80%, 30% 85%, 45% 70%, 60% 80%, 75% 65%, 90% 75%, 100% 60%, 100% 100%)',
                    'polygon(0% 100%, 20% 75%, 35% 80%, 50% 65%, 65% 75%, 80% 60%, 95% 70%, 100% 55%, 100% 100%)',
                    'polygon(0% 100%, 12% 85%, 28% 90%, 42% 75%, 58% 85%, 72% 70%, 88% 80%, 100% 65%, 100% 100%)'
                  ]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"
                style={{
                  clipPath: 'polygon(0% 100%, 20% 75%, 35% 80%, 50% 65%, 65% 75%, 80% 60%, 95% 70%, 100% 55%, 100% 100%)'
                }}
                animate={{
                  clipPath: [
                    'polygon(0% 100%, 20% 75%, 35% 80%, 50% 65%, 65% 75%, 80% 60%, 95% 70%, 100% 55%, 100% 100%)',
                    'polygon(0% 100%, 25% 70%, 40% 75%, 55% 60%, 70% 70%, 85% 55%, 100% 65%, 100% 50%, 100% 100%)',
                    'polygon(0% 100%, 18% 80%, 33% 85%, 48% 70%, 63% 80%, 78% 65%, 93% 75%, 100% 60%, 100% 100%)'
                  ]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
              />
            </div>
            
            {/* Company logo */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 lg:top-8 lg:left-8 flex items-center text-white/80 text-sm font-medium z-20">
              <img src={logo} alt="Logo" className="w-full h-12 sm:h-16 lg:h-20" />
            </div>
            
            <div className="relative z-10">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-sm mb-4 text-gray-300"
              >
                Let's get started
              </motion.p>
              
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 lg:mb-8 tracking-wide text-white"
              >
                SETUP YOUR ACCOUNT
              </motion.h1>
              
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xs px-4 lg:px-0"
              >
                Complete your profile setup to unlock the full potential of AI-powered website building.
              </motion.p>
            </div>
          </div>

          {/* Right side - Onboarding Form */}
          <div className="lg:w-1/2 bg-gradient-to-b from-gray-900/90 to-gray-800/90 p-6 sm:p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden min-h-[500px] lg:min-h-full">
            {/* Bottom gradient overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-primary/40 via-primary/30 to-transparent opacity-80" />
            
            {/* Animated wave layers */}
            <div className="absolute bottom-0 left-0 right-0 h-32">
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"
                style={{
                  clipPath: 'polygon(0% 65%, 15% 80%, 30% 70%, 45% 85%, 60% 75%, 75% 90%, 90% 85%, 100% 100%, 0% 100%)'
                }}
                animate={{
                  clipPath: [
                    'polygon(0% 65%, 15% 80%, 30% 70%, 45% 85%, 60% 75%, 75% 90%, 90% 85%, 100% 100%, 0% 100%)',
                    'polygon(0% 60%, 10% 75%, 25% 65%, 40% 80%, 55% 70%, 70% 85%, 85% 80%, 100% 100%, 0% 100%)',
                    'polygon(0% 75%, 18% 80%, 32% 70%, 48% 85%, 62% 75%, 78% 90%, 92% 85%, 100% 100%, 0% 100%)'
                  ]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-primary/25 to-transparent"
                style={{
                  clipPath: 'polygon(0% 60%, 10% 75%, 25% 65%, 40% 80%, 55% 70%, 70% 85%, 85% 80%, 100% 100%, 0% 100%)'
                }}
                animate={{
                  clipPath: [
                    'polygon(0% 60%, 10% 75%, 25% 65%, 40% 80%, 55% 70%, 70% 85%, 85% 80%, 100% 100%, 0% 100%)',
                    'polygon(0% 55%, 5% 70%, 20% 60%, 35% 75%, 50% 65%, 65% 80%, 80% 75%, 100% 100%, 0% 100%)',
                    'polygon(0% 65%, 12% 80%, 27% 70%, 42% 85%, 57% 75%, 72% 90%, 87% 85%, 100% 100%, 0% 100%)'
                  ]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"
                style={{
                  clipPath: 'polygon(0% 55%, 5% 70%, 20% 60%, 35% 75%, 50% 65%, 65% 80%, 80% 75%, 100% 100%, 0% 100%)'
                }}
                animate={{
                  clipPath: [
                    'polygon(0% 55%, 5% 70%, 20% 60%, 35% 75%, 50% 65%, 65% 80%, 80% 75%, 100% 100%, 0% 100%)',
                    'polygon(0% 50%, 15% 65%, 30% 55%, 45% 70%, 60% 60%, 75% 75%, 90% 70%, 100% 100%, 0% 100%)',
                    'polygon(0% 60%, 7% 75%, 22% 65%, 37% 80%, 52% 70%, 67% 85%, 82% 80%, 100% 100%, 0% 100%)'
                  ]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
              />
            </div>
            
            <div className="space-y-4 sm:space-y-6 relative z-10">
              {/* Progress bar */}
              <div className="mb-6 sm:mb-8">
                <div className="flex justify-between items-center mb-2">
                  {[1, 2, 3].map((s) => (
                    <motion.div
                      key={s}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                        s <= step
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground"
                      }`}
                      animate={{
                        scale: s === step ? 1.1 : 1,
                      }}
                    >
                      {s}
                    </motion.div>
                  ))}
                </div>
                <div className="h-1.5 sm:h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary rounded-full"
                    animate={{ width: `${(step / 3) * 100}%` }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>

              <div className="flex justify-between mt-6 pt-4 border-t border-border/30">
                <Button
                  variant="ghost"
                  onClick={() => setStep(step - 1)}
                  disabled={step === 1}
                  className="text-muted-foreground"
                >
                  Back
                </Button>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="glow"
                    onClick={() => {
                      if (step < 3) {
                        setStep(step + 1);
                      } else {
                        handleComplete();
                      }
                    }}
                    disabled={
                      (step === 1 && !selections.userType) ||
                      (step === 3 && !selections.websiteType)
                    }
                  >
                    {step === 3 ? "Get Started" : "Continue"}
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Onboarding;
