import { motion } from "framer-motion";
import { Link } from "wouter";
import { SidebarLayout } from "@/components/shared/SidebarLayout";
import { Button } from "@/components/ui/button";
import { Video, Users, Zap, Plus, TrendingUp, Clock, Download, Film } from "lucide-react";
import { PROJECTS } from "@/data/mock-data";
import { Badge } from "@/components/ui/badge";

const STATS = [
  { icon: Film, label: "Videos Generated", value: "24", trend: "+8 this week", color: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20" },
  { icon: Users, label: "AI Influencers", value: "8", trend: "2 created", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  { icon: Zap, label: "Credits Remaining", value: "450", trend: "of 500/mo", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  { icon: TrendingUp, label: "Avg. CTR", value: "6.8%", trend: "+1.2% vs last month", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
];

const STATUS_COLORS: Record<string, string> = {
  Generated: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Processing: "bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse",
  Draft: "bg-muted text-muted-foreground border-border/40",
};

export default function DashboardPage() {
  return (
    <SidebarLayout>
      <div className="p-6 md:p-8 space-y-8">
        {/* Top bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold text-foreground">Good morning</h1>
            <p className="text-muted-foreground text-sm mt-1">Here's what's happening with your content today.</p>
          </motion.div>
          <div className="flex gap-3">
            <Link href="/dashboard/influencers">
              <Button variant="outline" size="sm" className="border-border/60 hover:border-primary/40 gap-2">
                <Plus size={14} />
                Create Influencer
              </Button>
            </Link>
            <Link href="/dashboard/create-video">
              <Button size="sm" className="bg-gradient-to-r from-primary to-violet-500 text-white border-0 shadow-lg shadow-primary/25 gap-2">
                <Video size={14} />
                Generate Video
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`glass border ${stat.border} rounded-xl p-5 hover:border-primary/30 transition-all duration-300`}
              >
                <div className={`w-10 h-10 rounded-xl ${stat.bg} border ${stat.border} flex items-center justify-center mb-4`}>
                  <Icon size={18} className={stat.color} />
                </div>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                <div className={`text-xs ${stat.color} mt-1`}>{stat.trend}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href="/dashboard/create-video">
              <div className="glass border border-primary/20 rounded-xl p-5 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-violet-500 flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                    <Film size={22} className="text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Generate UGC Video</div>
                    <div className="text-xs text-muted-foreground mt-0.5">Upload product, select influencer, go</div>
                  </div>
                </div>
              </div>
            </Link>
            <Link href="/dashboard/create-video">
              <div className="glass border border-border/40 rounded-xl p-5 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Zap size={22} className="text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Create Ad Creative</div>
                    <div className="text-xs text-muted-foreground mt-0.5">High-converting ad in under 2 minutes</div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </motion.div>

        {/* Recent Projects */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Recent Projects</h2>
            <Link href="/dashboard/projects">
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 text-xs">
                View all
              </Button>
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {PROJECTS.slice(0, 4).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.07 }}
                className="glass border border-white/10 rounded-xl p-4 flex items-center gap-4 hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <Video size={16} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm text-foreground truncate">{project.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{project.type} · {project.influencer}</div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock size={12} />
                    {project.date}
                  </div>
                  <Badge className={`text-xs px-2 py-0.5 border ${STATUS_COLORS[project.status]}`}>
                    {project.status}
                  </Badge>
                  {project.status === "Generated" && (
                    <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-muted-foreground hover:text-primary">
                      <Download size={14} />
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SidebarLayout>
  );
}
