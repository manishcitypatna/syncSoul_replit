import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, ArrowRight } from "lucide-react";
import { INFLUENCERS } from "@/data/mock-data";

export function InfluencerSection() {
  return (
    <section className="py-24 bg-card/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-3">
              AI Influencers
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Meet your new
              <span className="text-primary"> content team</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link href="/auth/signup">
              <Button className="bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 gap-2">
                <Plus size={16} />
                Create Your Own
              </Button>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {INFLUENCERS.map((influencer, i) => (
            <motion.div
              key={influencer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] glass border border-white/10 group-hover:border-primary/40 transition-all duration-300 glow-box">
                <img
                  src={influencer.image}
                  alt={influencer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <div className="font-semibold text-sm text-white">{influencer.name}</div>
                  <Badge className="mt-1 bg-primary/20 border border-primary/30 text-primary text-[10px] px-1.5 py-0">
                    {influencer.category}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link href="/dashboard/influencers">
                    <Button size="sm" className="h-7 text-xs bg-primary/80 hover:bg-primary text-white border-0">
                      Use
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="mt-2 text-center">
                <div className="text-xs text-muted-foreground">{influencer.followers} followers</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link href="/auth/signup">
            <Button variant="outline" className="border-border/60 hover:border-primary/40 hover:bg-primary/5 gap-2">
              View All 50+ AI Influencers
              <ArrowRight size={16} />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
