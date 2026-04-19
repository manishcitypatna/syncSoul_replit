import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Users, 
  Video, 
  LayoutTemplate, 
  FolderKanban, 
  BarChart3, 
  Settings, 
  LogOut,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Users, label: "AI Influencers", href: "/dashboard/influencers" },
  { icon: Video, label: "Create Video", href: "/dashboard/create-video", highlight: true },
  { icon: LayoutTemplate, label: "Templates", href: "/dashboard/templates" },
  { icon: FolderKanban, label: "Projects", href: "/dashboard/projects" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

export function SidebarLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-r border-border/40 bg-card/50 backdrop-blur flex-shrink-0 hidden md:flex flex-col h-screen sticky top-0">
        <div className="h-16 flex items-center px-6 border-b border-border/40">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Sparkles size={18} />
            </div>
            <span className="font-bold text-xl tracking-tight">Soul Sync</span>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            
            return (
              <Link key={item.href} href={item.href}>
                <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all cursor-pointer ${
                  isActive 
                    ? "bg-primary/10 text-primary font-medium border border-primary/20" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                } ${item.highlight && !isActive ? "hover:border-primary/30 border border-transparent shadow-[0_0_15px_rgba(139,92,246,0.1)]" : ""}`}>
                  <Icon size={18} className={isActive ? "text-primary" : (item.highlight ? "text-primary" : "")} />
                  <span className={item.highlight && !isActive ? "text-foreground" : ""}>{item.label}</span>
                  {item.highlight && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-border/40">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-4">
            <div className="text-xs text-muted-foreground mb-1">Credits remaining</div>
            <div className="text-lg font-bold text-foreground flex items-baseline gap-1">
              450 <span className="text-xs font-normal text-muted-foreground">/ 500</span>
            </div>
            <div className="w-full bg-background rounded-full h-1.5 mt-2">
              <div className="bg-gradient-to-r from-primary to-purple-400 h-1.5 rounded-full" style={{ width: "90%" }}></div>
            </div>
          </div>
          
          <Link href="/">
            <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
              <LogOut size={16} className="mr-2" />
              Sign Out
            </Button>
          </Link>
        </div>
      </aside>

      {/* Mobile Nav Header */}
      <div className="md:hidden h-16 border-b border-border/40 flex items-center px-4 justify-between bg-card/80 backdrop-blur sticky top-0 z-30">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center text-white">
            <Sparkles size={14} />
          </div>
          <span className="font-bold text-lg">Soul Sync</span>
        </Link>
        {/* Simple mobile menu toggle could go here, keeping it simple for now */}
      </div>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-full overflow-x-hidden min-h-[calc(100vh-4rem)] md:min-h-screen">
        {children}
      </main>
    </div>
  );
}
