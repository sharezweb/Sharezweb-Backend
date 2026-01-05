import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  ChevronDown,
  Search,
  Plus,
  HelpCircle,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/firebase";
import { User, onAuthStateChanged } from "firebase/auth";

interface HeaderProps {
  sidebarCollapsed: boolean;
  isMobile?: boolean;
}

export function Header({ sidebarCollapsed, isMobile = false }: HeaderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const [showPortfolio, setShowPortfolio] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/websites?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  const getUserInitials = (user: User | null) => {
    if (!user) return "U";
    if (user.displayName) {
      return user.displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }
    return user.email?.[0]?.toUpperCase() || "U";
  };

  const getUserName = (user: User | null) => {
    if (!user) return "User";
    return user.displayName || user.email?.split('@')[0] || "User";
  };

  const getLeftPosition = () => {
    if (isMobile) {
      return sidebarCollapsed ? "left-[60px]" : "left-[200px]";
    }
    return sidebarCollapsed ? "left-20" : "left-[260px]";
  };

  return (
    <motion.header
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "fixed top-0 right-0 h-16 bg-card/80 backdrop-blur-xl border-b border-border z-40 flex items-center justify-between px-3 sm:px-6 transition-all duration-300",
        getLeftPosition()
      )}
    >
      {/* Left: Project Selector */}
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="relative">
          <button 
            onClick={() => setShowPortfolio(!showPortfolio)}
            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-primary/20 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">P</span>
            </div>
            {!isMobile && (
              <>
                <span className="font-medium text-xs sm:text-sm text-foreground">My Portfolio</span>
                <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
              </>
            )}
          </button>
          {showPortfolio && (
            <div className="absolute top-10 sm:top-12 left-0 w-48 sm:w-64 bg-card border border-border rounded-xl shadow-lg p-3 z-50">
              <div className="space-y-1">
                <button 
                  onClick={() => { window.location.href = '/websites'; setShowPortfolio(false); }}
                  className="w-full text-left p-2 rounded-lg hover:bg-secondary/50 text-xs sm:text-sm"
                >
                  My Portfolio
                </button>
                <button 
                  onClick={() => { window.location.href = '/websites?filter=ecommerce'; setShowPortfolio(false); }}
                  className="w-full text-left p-2 rounded-lg hover:bg-secondary/50 text-xs sm:text-sm"
                >
                  E-commerce Store
                </button>
                <button 
                  onClick={() => { window.location.href = '/websites?filter=blog'; setShowPortfolio(false); }}
                  className="w-full text-left p-2 rounded-lg hover:bg-secondary/50 text-xs sm:text-sm"
                >
                  Blog Website
                </button>
                <hr className="my-2" />
                <button 
                  onClick={() => { window.location.href = '/builder'; setShowPortfolio(false); }}
                  className="w-full text-left p-2 rounded-lg hover:bg-secondary/50 text-xs sm:text-sm text-primary"
                >
                  + Create New
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: Actions, Notifications, Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Quick Actions */}
        <button 
          onClick={() => window.location.href = '/builder'}
          className="p-1.5 sm:p-2 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
        </button>

        {/* Notifications */}
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative p-1.5 sm:p-2 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
        >
          <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
          {showNotifications && (
            <div className="absolute top-10 sm:top-12 right-0 w-64 sm:w-80 bg-card border border-border rounded-xl shadow-lg p-4 z-50">
              <h3 className="font-semibold text-xs sm:text-sm mb-3">Notifications</h3>
              <div className="space-y-2">
                <div className="p-2 rounded-lg bg-secondary/30">
                  <p className="text-xs text-foreground">Website deployed successfully</p>
                </div>
                <div className="p-2 rounded-lg bg-secondary/30">
                  <p className="text-xs text-foreground">New comment on your site</p>
                </div>
                <div className="p-2 rounded-lg bg-secondary/30">
                  <p className="text-xs text-foreground">Analytics report ready</p>
                </div>
              </div>
            </div>
          )}
          <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">3</span>
        </button>

        {/* Profile */}
        <button 
          onClick={() => window.location.href = '/settings'}
          className="flex items-center gap-2 sm:gap-3 p-1 sm:p-1.5 pr-2 sm:pr-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
        >
          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-primary to-yellow-500 flex items-center justify-center">
            <span className="text-xs sm:text-sm font-bold text-primary-foreground">{getUserInitials(user)}</span>
          </div>
          {!isMobile && (
            <div className="hidden sm:block text-left">
              <p className="text-xs sm:text-sm font-medium text-foreground">{getUserName(user)}</p>
            </div>
          )}
        </button>
      </div>
    </motion.header>
  );
}
