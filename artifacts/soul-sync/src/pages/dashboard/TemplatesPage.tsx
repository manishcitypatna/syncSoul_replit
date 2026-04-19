import { motion } from "framer-motion";
import { Link } from "wouter";
import { SidebarLayout } from "@/components/shared/SidebarLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Package, Star, Play, ShoppingBag, Heart, ArrowRight } from "lucide-react";

const TEMPLATES = [
  { id: "t1", title: "TikTok Product Ad", category: "Ad", duration: "15s", icon: Zap, color: "from-violet-500 to-purple-600", tag: "Best Seller", ctr: "8.4%" },
  { id: "t2", title: "Instagram Reel", category: "Reel", duration: "30s", icon: Heart, color: "from-pink-500 to-rose-500", tag: "Trending", ctr: "6.2%" },
  { id: "t3", title: "Unboxing Experience", category: "UGC", duration: "45s", icon: Package, color: "from-amber-500 to-orange-500", tag: null, ctr: "5.9%" },
  { id: "t4", title: "Product Review", category: "Review", duration: "60s", icon: Star, color: "from-blue-500 to-cyan-500", tag: "High Trust", ctr: "7.1%" },
  { id: "t5", title: "Demo Walkthrough", category: "Demo", duration: "90s", icon: Play, color: "from-emerald-500 to-teal-600", tag: null, ctr: "5.4%" },
  { id: "t6", title: "Lifestyle Showcase", category: "Lifestyle", duration: "30s", icon: ShoppingBag, color: "from-indigo-500 to-violet-500", tag: "Premium", ctr: "6.8%" },
];

export default function TemplatesPage() {
  return (
    <SidebarLayout>
      <div className="p-6 md:p-8 space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-foreground">Templates</h1>
          <p className="text-muted-foreground text-sm mt-1">Battle-tested content formats proven to convert.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATES.map((template, i) => {
            const Icon = template.icon;
            return (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.09 }}
                className="glass border border-white/10 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300 group"
              >
                <div className={`aspect-video bg-gradient-to-br ${template.color} relative flex items-center justify-center`}>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <Icon size={36} className="text-white/80 relative z-10" />
                  {template.tag && (
                    <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm border border-white/20 rounded-full px-2 py-0.5 text-xs text-white font-medium">
                      {template.tag}
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 text-xs text-white/70 bg-black/30 rounded-full px-2 py-0.5">
                    {template.duration}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                      <Play size={20} className="text-white ml-1" />
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="font-semibold text-foreground">{template.title}</h3>
                    <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs">{template.category}</Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <span>Avg CTR: <span className="text-primary font-medium">{template.ctr}</span></span>
                    <span>{template.duration}</span>
                  </div>
                  <Link href="/dashboard/create-video">
                    <Button size="sm" className="w-full gap-2 bg-card border border-border/60 text-foreground hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-all">
                      Use Template
                      <ArrowRight size={14} />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SidebarLayout>
  );
}
