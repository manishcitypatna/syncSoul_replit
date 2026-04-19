import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Star, User, Play, Heart } from "lucide-react";

const TABS = [
  {
    id: "unboxing",
    label: "Unboxing",
    icon: Package,
    headline: "Unboxing Videos That Drive Sales",
    desc: "AI influencers unbox your product with genuine excitement. Viewers connect emotionally — and buy.",
    stats: [{ label: "Avg CTR", val: "8.4%" }, { label: "Completion Rate", val: "73%" }],
  },
  {
    id: "review",
    label: "Review",
    icon: Star,
    headline: "Authentic Reviews at Scale",
    desc: "Generate verified-feeling product reviews from your AI personas. No coordination, no delays.",
    stats: [{ label: "Trust Score", val: "92%" }, { label: "Conversion Lift", val: "+47%" }],
  },
  {
    id: "influencer",
    label: "AI Influencer",
    icon: User,
    headline: "Your Own Digital Creator",
    desc: "Build a fully branded AI influencer. Their audience, their persona, your product — running 24/7.",
    stats: [{ label: "Reach", val: "Unlimited" }, { label: "Cost vs Real", val: "-94%" }],
  },
  {
    id: "demo",
    label: "Demo",
    icon: Play,
    headline: "Product Demos That Actually Convert",
    desc: "Show your product in action. AI narrates features, highlights benefits, and closes the sale.",
    stats: [{ label: "Avg Watch Time", val: "85%" }, { label: "Conversion Rate", val: "+38%" }],
  },
  {
    id: "lifestyle",
    label: "Lifestyle",
    icon: Heart,
    headline: "Aspirational Lifestyle Content",
    desc: "Place your product in beautiful lifestyle contexts. Create the dream your customers want to live.",
    stats: [{ label: "Brand Lift", val: "+61%" }, { label: "Engagement", val: "6.2%" }],
  },
];

export function ContentTabs() {
  const [active, setActive] = useState("unboxing");
  const activeTab = TABS.find(t => t.id === active)!;

  return (
    <section className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-4">
            Content Types
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Every format your brand needs
          </h2>
        </motion.div>

        {/* Tab Bar */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {TABS.map(tab => {
            const Icon = tab.icon;
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                    : "bg-card/60 border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/30"
                }`}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="glass border border-white/10 rounded-3xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{activeTab.headline}</h3>
              <p className="text-muted-foreground leading-relaxed mb-8">{activeTab.desc}</p>
              <div className="flex gap-8">
                {activeTab.stats.map(s => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold text-primary">{s.val}</div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="aspect-video bg-gradient-to-br from-primary/10 to-purple-900/20 rounded-2xl border border-primary/20 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-violet-500/5"></div>
              <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center backdrop-blur-sm">
                <Play size={28} className="text-primary ml-1" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="w-1/3 h-full bg-gradient-to-r from-primary to-violet-400 rounded-full"></div>
                </div>
                <span className="text-xs text-muted-foreground">0:15</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
