import { motion } from "framer-motion";
import { SidebarLayout } from "@/components/shared/SidebarLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Video, Download, Eye, Clock, Plus, Filter } from "lucide-react";
import { PROJECTS } from "@/data/mock-data";

const STATUS_COLORS: Record<string, string> = {
  Generated: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Processing: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Draft: "bg-muted/50 text-muted-foreground border-border/40",
};

export default function ProjectsPage() {
  return (
    <SidebarLayout>
      <div className="p-6 md:p-8 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold text-foreground">Projects</h1>
            <p className="text-muted-foreground text-sm mt-1">All your generated videos in one place.</p>
          </motion.div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" className="border-border/60 gap-2">
              <Filter size={14} />
              Filter
            </Button>
            <Link href="/dashboard/create-video">
              <Button size="sm" className="bg-gradient-to-r from-primary to-violet-500 text-white border-0 shadow-lg shadow-primary/25 gap-2">
                <Plus size={14} />
                New Video
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.09 }}
              className="glass border border-white/10 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300 group"
            >
              {/* Video Thumbnail */}
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-violet-900/20 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-violet-500/5"></div>
                <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Video size={20} className="text-primary" />
                </div>
                <Badge className={`absolute top-3 right-3 border ${STATUS_COLORS[project.status]} text-xs`}>
                  {project.status === "Processing" && (
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block mr-1.5 animate-pulse"></span>
                  )}
                  {project.status}
                </Badge>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-semibold text-foreground mb-1 truncate">{project.title}</h3>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                  <span>{project.type}</span>
                  <span>•</span>
                  <span>{project.influencer}</span>
                  <span className="ml-auto flex items-center gap-1">
                    <Clock size={11} />
                    {project.date}
                  </span>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-1.5 border-border/60 hover:border-primary/40 text-xs">
                    <Eye size={13} />
                    Preview
                  </Button>
                  {project.status === "Generated" ? (
                    <Button size="sm" className="flex-1 gap-1.5 bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 text-xs">
                      <Download size={13} />
                      Download
                    </Button>
                  ) : (
                    <Button size="sm" disabled className="flex-1 text-xs bg-card border border-border/40 text-muted-foreground">
                      {project.status === "Processing" ? "Processing..." : "Draft"}
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SidebarLayout>
  );
}
