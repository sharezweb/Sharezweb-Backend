import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Globe,
  Wand2,
  Mic,
  FileText,
  BarChart3,
  Zap,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { authService } from "@/lib/firebase";
import { toast } from "@/hooks/use-toast";
import logo from '/src/assets/logo.svg'
import fav from '/src/assets/fav.svg'

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: Globe, label: "My Websites", path: "/websites" },
  { icon: Wand2, label: "AI Builder", path: "/builder" },
  { icon: Mic, label: "Voice Commands", path: "/voice" },
  { icon: FileText, label: "Content Generator", path: "/content" },
  { icon: BarChart3, label: "Analytics", path: "/analytics" },
  { icon: Zap, label: "Performance", path: "/performance" },
  { icon: Users, label: "Team", path: "/team" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  isMobile?: boolean;
}

export function Sidebar({ collapsed, onToggle, isMobile = false }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authService.signOut();
      toast({
        title: "Logged out",
        description: "You have been successfully logged out.",
      });
      navigate("/login");
    } catch (error: any) {
      toast({
        title: "Logout failed",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isMobile ? (collapsed ? 60 : 200) : (collapsed ? 80 : 260) }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border z-50 flex flex-col"
    >
      {/* Logo */}
      <div className="p-4 flex items-center justify-between border-b border-sidebar-border">
        <AnimatePresence mode="wait">
          {!collapsed && (
            <div className="w-full h-8 flex items-center justify-center mx-auto">
              <img src={logo} alt="Logo" className="w-full h-8" />
            </div>
          )}
        </AnimatePresence>
        {collapsed && (
          <div className="w-full h-8 flex items-center justify-center mx-auto">
            <img src={fav} alt="Logo" className="w-full h-8" />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 sm:p-4 p-2 sm:space-y-2 space-y-6 overflow-y-auto">
        {navItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="block"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "flex items-center rounded-2xl transition-all duration-300 group relative overflow-hidden",
                  collapsed ? "justify-center px-2 sm:px-3 py-2.5 sm:py-3" : "gap-3 px-3 sm:px-4 py-2.5 sm:py-3",
                  isActive
                    ? "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/25"
                    : "text-sidebar-foreground hover:bg-gradient-to-r hover:from-sidebar-accent hover:to-sidebar-accent/80 hover:text-sidebar-accent-foreground hover:shadow-md"
                )}
                title={collapsed ? item.label : undefined}
              >
                {isActive && (
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 rounded-2xl"
                  />
                )}
                <Icon
                  className={cn(
                    "w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-all duration-300 relative z-10",
                    isActive && "text-primary-foreground drop-shadow-sm",
                    !isActive && "group-hover:scale-110 group-hover:rotate-3"
                  )}
                />
                <AnimatePresence mode="wait">
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      className="font-semibold text-xs sm:text-sm whitespace-nowrap overflow-hidden relative z-10"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout & Toggle */}
      <div className="p-4 border-t border-sidebar-border space-y-3">
        <button
          onClick={handleLogout}
          title={collapsed ? "Logout" : undefined}
          className={cn(
            "w-full flex items-center rounded-2xl text-sidebar-foreground hover:bg-gradient-to-r hover:from-destructive/10 hover:to-destructive/5 hover:text-destructive transition-all duration-300 group",
            collapsed ? "justify-center px-2 sm:px-3 py-2.5 sm:py-3" : "gap-3 px-3 sm:px-4 py-2.5 sm:py-3"
          )}
        >
          <LogOut className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 group-hover:scale-110 transition-transform duration-300" />
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-semibold text-xs sm:text-sm"
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {!isMobile && (
          <button
            onClick={onToggle}
            className={cn(
              "w-full flex items-center rounded-2xl bg-gradient-to-r from-sidebar-accent to-sidebar-accent/80 text-sidebar-foreground hover:from-primary/20 hover:to-primary/10 hover:text-primary transition-all duration-300 hover:scale-105 hover:shadow-md",
              collapsed ? "justify-center p-2.5 sm:p-3" : "justify-center p-3"
            )}
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </button>
        )}
      </div>
    </motion.aside>
  );
}
