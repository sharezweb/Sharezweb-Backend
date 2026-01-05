import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordStrengthMeter } from "@/components/auth/PasswordStrengthMeter";
import { toast } from "@/hooks/use-toast";
import { authService } from "@/lib/firebase";
import logo from '/src/assets/logo.svg'

const Signup = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (!/^[A-Za-z ]+$/.test(formData.fullName)) {
      newErrors.fullName = "Full name can only contain letters and spaces";
    }
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (!/^(?=.{8,}$)(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).*$/.test(formData.password)) {
      newErrors.password = "Password must be 8+ characters with uppercase, lowercase, number, and special character";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (!formData.acceptTerms) {
      newErrors.acceptTerms = "You must accept the terms and privacy policy";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    setIsLoading(true);
    try {
      if (provider === 'google') {
        await authService.signInWithGoogle();
      } else {
        await authService.signInWithGithub();
      }
      toast({
        title: "Account created!",
        description: "Welcome to SharezWeb.cloud",
      });
      navigate("/onboarding");
    } catch (error: any) {
      toast({
        title: "Signup failed",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      await authService.signUp(formData.email, formData.password, formData.fullName);
      toast({
        title: "Account created!",
        description: "Welcome to SharezWeb.cloud",
      });
      navigate("/onboarding");
    } catch (error: any) {
      toast({
        title: "Signup failed",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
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
                Join the Future
              </motion.p>
              
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 lg:mb-8 tracking-wide text-white"
              >
                CREATE ACCOUNT
              </motion.h1>
              
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xs px-4 lg:px-0"
              >
                Create your account and start building professional websites with AI-powered tools in minutes.
              </motion.p>
            </div>
          </div>

          {/* Right side - Signup Form */}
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
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 relative z-10">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <div className="relative">
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className={errors.fullName ? "border-destructive" : ""}
                  />
                  {errors.fullName && (
                    <div className="absolute -top-2 left-2 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded z-10">
                      {errors.fullName}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={errors.email ? "border-destructive" : ""}
                  />
                  {errors.email && (
                    <div className="absolute -top-2 left-2 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded z-10">
                      {errors.email}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className={errors.password ? "border-destructive pr-10" : "pr-10"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  {errors.password && (
                    <div className="absolute -top-2 left-2 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded z-10 max-w-xs">
                      {errors.password}
                    </div>
                  )}
                </div>
                <PasswordStrengthMeter password={formData.password} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className={errors.confirmPassword ? "border-destructive pr-10" : "pr-10"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  {errors.confirmPassword && (
                    <div className="absolute -top-2 left-2 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded z-10">
                      {errors.confirmPassword}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={formData.acceptTerms}
                    onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
                    className="rounded border-border accent-primary"
                  />
                  <span className="text-xs sm:text-sm text-muted-foreground">
                    I accept the{" "}
                    <Link to="https://sharezweb.cloud/terms-conditions" target="_blank" className="text-primary hover:text-primary/80">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="https://sharezweb.cloud/privacy-policy" target="_blank" className="text-primary hover:text-primary/80">
                      Privacy Policy
                    </Link>
                  </span>
                  {errors.acceptTerms && (
                    <div className="absolute -top-8 left-0 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded z-10">
                      {errors.acceptTerms}
                    </div>
                  )}
                </label>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSocialLogin('google')}
                  disabled={isLoading}
                  className="w-full"
                >
                  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Google
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSocialLogin('github')}
                  disabled={isLoading}
                  className="w-full"
                >
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  GitHub
                </Button>
              </div>

              <div className="text-center">
                <span className="text-sm text-muted-foreground">Already have an account? </span>
                <Link to="/login" className="text-sm text-primary hover:underline">
                  Sign in
                </Link>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;