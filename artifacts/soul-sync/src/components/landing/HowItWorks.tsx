import { motion } from "framer-motion";
import { Upload, UserSquare2, Play, Share2 } from "lucide-react";

const STEPS = [
  { icon: Upload, title: "Upload Product", desc: "Drop your product link or upload media. Our AI scans it instantly.", num: "01" },
  { icon: UserSquare2, title: "Choose AI Influencer", desc: "Select from our library of digital creators or build your own.", num: "02" },
  { icon: Play, title: "Generate Video", desc: "AI produces a professional-quality video in under 2 minutes.", num: "03" },
  { icon: Share2, title: "Publish & Convert", desc: "Export to TikTok, Instagram, YouTube Shorts, and beyond.", num: "04" },
];

export function HowItWorks() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-4">
            Simple Process
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            From idea to live ad in
            <span className="text-primary"> 4 steps</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            No studio. No casting. No waiting weeks. Just fast, powerful AI content.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative glass border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="absolute top-4 right-4 text-4xl font-black text-white/5 select-none">
                  {step.num}
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <Icon size={22} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
