import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  User,
  Bell,
  Shield,
  Palette,
  Mic,
  Globe,
  CreditCard,
  Save,
  ChevronRight,
} from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const settingsSections = [
  { id: "profile", icon: User, label: "Profile" },
  { id: "notifications", icon: Bell, label: "Notifications" },
  { id: "security", icon: Shield, label: "Security" },
  { id: "appearance", icon: Palette, label: "Appearance" },
  { id: "voice", icon: Mic, label: "Voice Settings" },
  { id: "domains", icon: Globe, label: "Domains" },
  { id: "billing", icon: CreditCard, label: "Billing" },
];

const Settings = () => {
  const [activeSection, setActiveSection] = useState("profile");
  const [profileData, setProfileData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    bio: ""
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const displayName = user.displayName || "";
        const nameParts = displayName.split(" ");
        setProfileData({
          firstName: nameParts[0] || "",
          lastName: nameParts.slice(1).join(" ") || "",
          email: user.email || "",
          company: "",
          bio: ""
        });
      }
    });
    return () => unsubscribe();
  }, []);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [showDomainDialog, setShowDomainDialog] = useState(false);
  const [domainInput, setDomainInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [voiceSettings, setVoiceSettings] = useState({
    recognition: true,
    feedback: false,
    language: "English (US)",
    sensitivity: 70
  });
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    marketing: true,
    security: true
  });
  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: ""
  });
  const [appearance, setAppearance] = useState({
    theme: "Dark",
    language: "English"
  });

  const handleSaveProfile = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Profile saved:', profileData);
      // Show success message or toast here
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUploadAvatar = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        console.log('Uploading avatar:', file.name);
        // Handle file upload here
      }
    };
    input.click();
  };

  const handleRemoveAvatar = () => {
    console.log('Avatar removed');
    // Handle avatar removal here
  };

  const toggleVoiceSetting = (key: string) => {
    setVoiceSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleNotification = (key: string) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleUpdatePassword = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Password updated');
      setSecurity({ currentPassword: "", newPassword: "" });
    } catch (error) {
      console.error('Error updating password:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddDomain = async () => {
    setShowDomainDialog(true);
  };

  const confirmAddDomain = async () => {
    if (domainInput.trim()) {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log('Adding domain:', domainInput);
        setDomainInput("");
        setShowDomainDialog(false);
      } catch (error) {
        console.error('Error adding domain:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleUpgradePlan = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Upgrading plan');
    } catch (error) {
      console.error('Error upgrading plan:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelPlan = () => {
    setShowCancelDialog(true);
  };

  const confirmCancelPlan = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Plan canceled');
      setShowCancelDialog(false);
    } catch (error) {
      console.error('Error canceling plan:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 sm:mb-8"
      >
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-2">
          Settings
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Manage your account preferences and configurations
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Settings Navigation */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-3 sm:p-4"
        >
          <nav className="space-y-1">
            {settingsSections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.button
                  key={section.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  onClick={() => setActiveSection(section.id)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-all",
                    activeSection === section.id
                      ? "bg-primary/20 text-primary"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="font-medium text-sm sm:text-base">{section.label}</span>
                  </div>
                  <ChevronRight
                    className={cn(
                      "w-4 h-4 transition-transform",
                      activeSection === section.id && "text-primary"
                    )}
                  />
                </motion.button>
              );
            })}
          </nav>
        </motion.div>

        {/* Settings Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 glass-card rounded-2xl p-4 sm:p-6"
        >
          {activeSection === "profile" && (
            <div>
              <h2 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
                Profile Settings
              </h2>

              {/* Avatar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-border">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-primary to-yellow-500 flex items-center justify-center">
                  <span className="text-2xl sm:text-3xl font-bold text-primary-foreground">
                    {profileData.firstName.charAt(0)}{profileData.lastName.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-foreground mb-2">
                    Profile Picture
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3">
                    Upload a new avatar or remove the current one
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleUploadAvatar}
                      className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium"
                    >
                      Upload New
                    </button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <button className="px-4 py-2 rounded-xl bg-secondary text-foreground text-sm font-medium">
                          Remove
                        </button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Remove Profile Picture</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to remove your profile picture? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={handleRemoveAvatar}>
                            Remove
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={profileData.firstName}
                      onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={profileData.lastName}
                      onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    value={profileData.company}
                    onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Bio
                  </label>
                  <textarea
                    rows={4}
                    value={profileData.bio}
                    onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSaveProfile}
                  disabled={isLoading}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-5 h-5" />
                  {isLoading ? 'Saving...' : 'Save Changes'}
                </motion.button>
              </div>
            </div>
          )}

          {activeSection === "notifications" && (
            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-6">
                Notification Settings
              </h2>
              <div className="space-y-4">
                {[
                  { key: "email", label: "Email Notifications", desc: "Receive updates via email" },
                  { key: "push", label: "Push Notifications", desc: "Browser notifications" },
                  { key: "marketing", label: "Marketing Updates", desc: "Product news and offers" },
                  { key: "security", label: "Security Alerts", desc: "Important security notifications" },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
                    <div>
                      <h4 className="font-medium text-foreground mb-1">{item.label}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <button
                      onClick={() => toggleNotification(item.key)}
                      className={`w-12 h-6 rounded-full relative transition-all ${notifications[item.key] ? "bg-primary" : "bg-secondary border border-border"
                        }`}
                    >
                      <div className={`absolute top-1 w-4 h-4 rounded-full transition-all ${notifications[item.key] ? "right-1 bg-primary-foreground" : "left-1 bg-muted-foreground"
                        }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === "security" && (
            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-6">
                Security Settings
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Current Password</label>
                  <input
                    type="password"
                    value={security.currentPassword}
                    onChange={(e) => setSecurity({ ...security, currentPassword: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">New Password</label>
                  <input
                    type="password"
                    value={security.newPassword}
                    onChange={(e) => setSecurity({ ...security, newPassword: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <button
                  onClick={handleUpdatePassword}
                  disabled={isLoading || !security.currentPassword || !security.newPassword}
                  className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </div>
          )}

          {activeSection === "appearance" && (
            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-6">
                Appearance Settings
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Theme</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:outline-none">
                    <option>Dark</option>
                    <option>Light</option>
                    <option>System</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Language</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:outline-none">
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeSection === "domains" && (
            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-6">
                Domain Management
              </h2>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="font-medium text-foreground">example.com</h4>
                  <p className="text-sm text-muted-foreground">Connected • SSL Active</p>
                </div>
                <button
                  onClick={handleAddDomain}
                  disabled={isLoading}
                  className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Adding...' : 'Add Domain'}
                </button>
              </div>

              <AlertDialog open={showDomainDialog} onOpenChange={setShowDomainDialog}>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Add New Domain</AlertDialogTitle>
                    <AlertDialogDescription>
                      Enter the domain name you want to connect to your account.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <div className="py-4">
                    <input
                      type="text"
                      placeholder="example.com"
                      value={domainInput}
                      onChange={(e) => setDomainInput(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <AlertDialogFooter>
                    <AlertDialogCancel onClick={() => setShowDomainDialog(false)}>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={confirmAddDomain} disabled={!domainInput.trim()}>
                      Add Domain
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          )}

          {activeSection === "billing" && (
            <div>
              <h2 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
                Billing & Subscription
              </h2>

              <div className="space-y-4 sm:space-y-6">
                <div className="p-4 sm:p-6 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm sm:text-base font-medium text-foreground mb-1.5 sm:mb-2">
                    Pro Plan
                  </h4>

                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                    $29/month • Next billing: Jan 15, 2024
                  </p>

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <button
                      onClick={handleUpgradePlan}
                      disabled={isLoading}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? "Processing..." : "Upgrade"}
                    </button>

                    <button
                      onClick={handleCancelPlan}
                      disabled={isLoading}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-destructive/20 text-destructive text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? "Processing..." : "Cancel"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Cancel Confirmation Dialog */}
              <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
                <AlertDialogContent className="max-w-[90vw] sm:max-w-md">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Cancel Subscription</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to cancel your subscription? This action cannot
                      be undone and you will lose access to Pro features.
                    </AlertDialogDescription>
                  </AlertDialogHeader>

                  <AlertDialogFooter className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3">
                    <AlertDialogCancel onClick={() => setShowCancelDialog(false)}>
                      Keep Subscription
                    </AlertDialogCancel>
                    <AlertDialogAction
                      onClick={confirmCancelPlan}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      Cancel Subscription
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          )}

          {activeSection === "voice" && (
            <div>
              <h2 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
                Voice Settings
              </h2>

              <div className="space-y-4 sm:space-y-6">
                {/* Voice Recognition */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 sm:p-4 rounded-xl bg-secondary/50">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm sm:text-base font-medium text-foreground mb-1">
                      Voice Recognition
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Enable voice commands for the AI builder
                    </p>
                  </div>

                  <button
                    onClick={() => toggleVoiceSetting("recognition")}
                    className={`w-11 h-6 sm:w-12 sm:h-6 rounded-full relative transition-all flex-shrink-0 ${voiceSettings.recognition
                      ? "bg-primary"
                      : "bg-secondary border border-border"
                      }`}
                  >
                    <div
                      className={`absolute top-0.5 sm:top-1 w-4 h-4 rounded-full transition-all ${voiceSettings.recognition
                        ? "right-0.5 sm:right-1 bg-primary-foreground"
                        : "left-0.5 sm:left-1 bg-muted-foreground"
                        }`}
                    />
                  </button>
                </div>

                {/* Voice Feedback */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 sm:p-4 rounded-xl bg-secondary/50">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm sm:text-base font-medium text-foreground mb-1">
                      Voice Feedback
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      AI responds with voice confirmations
                    </p>
                  </div>

                  <button
                    onClick={() => toggleVoiceSetting("feedback")}
                    className={`w-11 h-6 sm:w-12 sm:h-6 rounded-full relative transition-all flex-shrink-0 ${voiceSettings.feedback
                      ? "bg-primary"
                      : "bg-secondary border border-border"
                      }`}
                  >
                    <div
                      className={`absolute top-0.5 sm:top-1 w-4 h-4 rounded-full transition-all ${voiceSettings.feedback
                        ? "right-0.5 sm:right-1 bg-primary-foreground"
                        : "left-0.5 sm:left-1 bg-muted-foreground"
                        }`}
                    />
                  </button>
                </div>

                {/* Voice Language */}
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
                    Voice Language
                  </label>
                  <select
                    value={voiceSettings.language}
                    onChange={(e) =>
                      setVoiceSettings({ ...voiceSettings, language: e.target.value })
                    }
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-secondary/50 border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option>English (US)</option>
                    <option>English (UK)</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                </div>

                {/* Sensitivity */}
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
                    Sensitivity
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={voiceSettings.sensitivity}
                    onChange={(e) =>
                      setVoiceSettings({
                        ...voiceSettings,
                        sensitivity: Number(e.target.value),
                      })
                    }
                    className="w-full accent-primary"
                  />
                </div>
              </div>
            </div>
          )}

          {activeSection !== "profile" && activeSection !== "voice" && activeSection !== "notifications" && activeSection !== "security" && activeSection !== "appearance" && activeSection !== "domains" && activeSection !== "billing" && (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                {settingsSections.find((s) => s.id === activeSection)?.icon && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    {(() => {
                      const Icon = settingsSections.find((s) => s.id === activeSection)?.icon;
                      return Icon ? <Icon className="w-8 h-8 text-primary" /> : null;
                    })()}
                  </motion.div>
                )}
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                {settingsSections.find((s) => s.id === activeSection)?.label} Settings
              </h3>
              <p className="text-muted-foreground text-center max-w-sm">
                This section is coming soon. Stay tuned for updates!
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
