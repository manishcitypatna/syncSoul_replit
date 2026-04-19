import { motion } from "framer-motion";
import { Users, Film, Megaphone, Layers, Globe, Wand2 } from "lucide-react";

const FEATURES = [
  {
    icon: Users,
    title: "AI Influencer Creation",
    desc: "Build photorealistic digital personas with custom styles, voices, and personalities tailored to your brand.",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: Film,
    title: "UGC Video Generator",
    desc: "Produce authentic user-generated content at scale — unboxings, reviews, reactions — all AI-crafted.",
    gradient: "from-blue-500 to-violet-500",
  },
  {
    icon: Megaphone,
    title: "AI Ad Video Engine",
    desc: "Generate high-converting ad creatives optimized for TikTok, Instagram, and YouTube in minutes.",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Layers,
    title: "Multi-Format Templates",
    desc: "Start from battle-tested content templates — unboxing, demo, testimonial, lifestyle, and more.",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: Globe,
    title: "Multi-Platform Export",
    desc: "Export in the right dimensions and specs for every platform automatically. No re-editing needed.",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    icon: Wand2,
    title: "Script AI Assistant",
    desc: "Tell us your product, and our AI writes compelling scripts that convert. Edit in seconds.",
    gradient: "from-cyan-500 to-blue-500",
  },
];

export function Features() {
  return (
    <section className="py-24 bg-card/20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-4">
            Core Features
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Everything you need to
            <span className="text-primary"> dominate content</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            One platform. Every content format. Unlimited scale.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass border border-white/10 rounded-2xl p-6 hover:border-primary/30 hover:glow-box transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-lg">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
