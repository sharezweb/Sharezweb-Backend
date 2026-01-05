import { motion } from "framer-motion";
import { useState } from "react";
import {
  Users,
  UserPlus,
  Mail,
  Trash2,
  MoreVertical,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { cn } from "@/lib/utils";

const teamMembers = [
  {
    id: "1",
    name: "John Doe",
    email: "john@sharezweb.cloud",
    role: "Owner",
    avatar: "JD",
    status: "active",
    lastActive: "Just now",
  },
  {
    id: "2",
    name: "Sarah Wilson",
    email: "sarah@sharezweb.cloud",
    role: "Admin",
    avatar: "SW",
    status: "active",
    lastActive: "5 min ago",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@sharezweb.cloud",
    role: "Editor",
    avatar: "MJ",
    status: "active",
    lastActive: "2 hours ago",
  },
  {
    id: "4",
    name: "Emily Chen",
    email: "emily@sharezweb.cloud",
    role: "Viewer",
    avatar: "EC",
    status: "pending",
    lastActive: "Invited",
  },
];

const roleColors = {
  Owner: "bg-primary/20 text-primary",
  Admin: "bg-info/20 text-info",
  Editor: "bg-success/20 text-success",
  Viewer: "bg-warning/20 text-warning",
};

const Team = () => {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Viewer");
  const [members, setMembers] = useState(teamMembers);

  const handleInvite = () => {
    if (inviteEmail.trim()) {
      const newMember = {
        id: String(members.length + 1),
        name: inviteEmail.split('@')[0],
        email: inviteEmail,
        role: inviteRole,
        avatar: inviteEmail.substring(0, 2).toUpperCase(),
        status: "pending",
        lastActive: "Invited"
      };
      setMembers([...members, newMember]);
      setInviteEmail("");
      setShowInviteModal(false);
    }
  };

  const removeMember = (id: string) => {
    setMembers(members.filter(member => member.id !== id));
  };

  const changeRole = (id: string, newRole: string) => {
    setMembers(members.map(member =>
      member.id === id ? { ...member, role: newRole } : member
    ));
  };

  return (
    <DashboardLayout>
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 sm:mb-6 lg:mb-8"
      >
        <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-1 sm:mb-2">
              Team & Collaboration
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Manage team members and their permissions
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowInviteModal(true)}
            className="
    flex items-center justify-center gap-2
    px-4 sm:px-6
    py-3
    rounded-xl
    bg-primary text-primary-foreground
    text-sm sm:text-base
    font-medium
    glow-primary
    w-full sm:w-auto
  "
          >
            <UserPlus className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">Invite Member</span>
            <span className="sm:hidden">Invite</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Team Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6 lg:mb-8">
        {[
          { label: "Total Members", value: members.length.toString(), icon: Users },
          { label: "Active Now", value: members.filter(m => m.status === "active").length.toString(), icon: CheckCircle },
          { label: "Pending Invites", value: members.filter(m => m.status === "pending").length.toString(), icon: Clock },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground">
                    {stat.value}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Team Members List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card rounded-xl sm:rounded-2xl overflow-hidden"
      >
        <div className="p-4 sm:p-6 border-b border-border">
          <h2 className="font-heading font-semibold text-base sm:text-lg text-foreground">
            Team Members
          </h2>
        </div>

        <div className="divide-y divide-border">
          {members.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-6 hover:bg-secondary/30 transition-colors gap-3 sm:gap-0"
            >
              <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                <div
                  className={cn(
                    "w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                    member.status === "active"
                      ? "bg-gradient-to-br from-primary to-yellow-500"
                      : "bg-secondary"
                  )}
                >
                  <span
                    className={cn(
                      "font-bold text-sm sm:text-base",
                      member.status === "active"
                        ? "text-primary-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {member.avatar}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-medium text-foreground text-sm sm:text-base truncate">{member.name}</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1 truncate">
                    <Mail className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate">{member.email}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-6">
                <div className="flex items-center justify-between sm:justify-start gap-3 sm:gap-6">
                  <div
                    className={cn(
                      "px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs font-medium",
                      roleColors[member.role as keyof typeof roleColors]
                    )}
                  >
                    {member.role}
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
                    {member.status === "active" ? (
                      <div className="w-2 h-2 rounded-full bg-success" />
                    ) : (
                      <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-warning" />
                    )}
                    <span className="whitespace-nowrap">{member.lastActive}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-2">
                  <select
                    value={member.role}
                    onChange={(e) => changeRole(member.id, e.target.value)}
                    disabled={member.role === "Owner"}
                    className="flex-1 sm:flex-none px-2.5 sm:px-3 py-1.5 sm:py-1 rounded-lg bg-secondary text-foreground text-xs sm:text-sm border border-border focus:outline-none disabled:opacity-50"
                  >
                    <option>Owner</option>
                    <option>Admin</option>
                    <option>Editor</option>
                    <option>Viewer</option>
                  </select>
                  {member.role !== "Owner" && (
                    <button
                      onClick={() => removeMember(member.id)}
                      className="p-1.5 sm:p-2 rounded-lg hover:bg-destructive/20 text-destructive transition-colors flex-shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Invite Modal */}
      {showInviteModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowInviteModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-6 w-full max-w-md mx-4"
          >
            <h3 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-3 sm:mb-4">
              Invite Team Member
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6">
              Send an invitation to collaborate on your projects
            </p>

            <div className="space-y-3 sm:space-y-4">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="colleague@example.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2">
                  Role
                </label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-secondary/50 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option>Admin</option>
                  <option>Editor</option>
                  <option>Viewer</option>
                </select>
              </div>

              <div className="flex gap-2 sm:gap-3 pt-2 sm:pt-4">
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-secondary text-foreground font-medium text-sm"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleInvite}
                  disabled={!inviteEmail.trim()}
                  className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm disabled:opacity-50"
                >
                  Send Invite
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </DashboardLayout>
  );
};

export default Team;
