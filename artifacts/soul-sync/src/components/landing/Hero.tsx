import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Play, ArrowRight, Zap, Shield, TrendingUp } from "lucide-react";
import { INFLUENCERS } from "@/data/mock-data";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-6"
            >
              <Zap size={12} />
              AI-Powered Influencer Engine
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6"
            >
              Create AI Influencers
              <span className="block bg-gradient-to-r from-primary via-violet-400 to-purple-300 bg-clip-text text-transparent glow-text">
                That Sell Your Product
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed"
            >
              Generate reels, UGC videos, and ad creatives — without hiring creators. Launch campaigns in minutes, not weeks.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <Link href="/auth/signup">
                <Button size="lg" className="bg-gradient-to-r from-primary to-violet-500 hover:from-primary/90 hover:to-violet-500/90 text-white shadow-xl shadow-primary/30 border-0 text-base font-semibold px-8">
                  Get Started Free
                  <ArrowRight size={18} className="ml-2" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="border-border/60 text-foreground hover:bg-white/5 text-base gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Play size={14} className="text-primary ml-0.5" />
                </div>
                Watch Demo
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center gap-6"
            >
              {[
                { icon: Zap, text: "10x Faster" },
                { icon: Shield, text: "Commercial License" },
                { icon: TrendingUp, text: "80% Cost Reduction" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Icon size={14} className="text-primary" />
                  {text}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative grid grid-cols-2 gap-4">
              {INFLUENCERS.slice(0, 4).map((influencer, i) => (
                <motion.div
                  key={influencer.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className={`glass rounded-2xl overflow-hidden border border-white/10 glow-box group hover:border-primary/30 transition-all duration-300 ${i === 1 ? "mt-8" : ""} ${i === 3 ? "-mt-8" : ""}`}
                >
                  <div className="aspect-[3/4] relative overflow-hidden">
                    <img
                      src={influencer.image}
                      alt={influencer.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <div className="font-semibold text-sm text-white">{influencer.name}</div>
                      <div className="text-xs text-primary">{influencer.category}</div>
                    </div>
                    {/* Engagement badge */}
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-green-500/20 border border-green-500/30 text-xs text-green-400 font-medium">
                      {influencer.engagement} avg
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Floating stats */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -left-8 top-1/2 glass border border-white/10 rounded-xl p-3 shadow-xl"
            >
              <div className="text-xs text-muted-foreground mb-1">Videos Generated</div>
              <div className="text-2xl font-bold text-primary">142K+</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.0 }}
              className="absolute -right-4 bottom-12 glass border border-primary/20 rounded-xl p-3 shadow-xl shadow-primary/10"
            >
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <div className="text-xs font-medium text-foreground">Generating now...</div>
              </div>
              <div className="text-xs text-muted-foreground mt-1">Summer campaign reel</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
