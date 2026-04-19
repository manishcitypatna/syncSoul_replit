import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Check, Zap } from "lucide-react";
import { PRICING_TIERS } from "@/data/mock-data";

export function Pricing() {
  return (
    <section className="py-24 bg-card/20" id="pricing">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-4">
            Simple Pricing
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Start free. Scale fast.
          </h2>
          <p className="text-muted-foreground text-lg">No contracts. Cancel anytime.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PRICING_TIERS.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 flex flex-col ${
                tier.highlight
                  ? "bg-gradient-to-b from-primary/20 to-primary/5 border-2 border-primary/50 shadow-xl shadow-primary/20"
                  : "glass border border-white/10 hover:border-primary/30"
              } transition-all duration-300`}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-white text-xs font-semibold shadow-lg shadow-primary/30">
                    <Zap size={11} />
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="mb-6">
                <div className="text-sm font-medium text-muted-foreground mb-2">{tier.name}</div>
                <div className="text-4xl font-black text-foreground">
                  {tier.price}<span className="text-base font-normal text-muted-foreground">/mo</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{tier.description}</p>
              </div>

              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {tier.features.map(feature => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check size={15} className="text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href="/auth/signup">
                <Button
                  className={`w-full ${
                    tier.highlight
                      ? "bg-gradient-to-r from-primary to-violet-500 hover:from-primary/90 hover:to-violet-500/90 text-white shadow-lg shadow-primary/25 border-0"
                      : "bg-card border border-border/60 text-foreground hover:bg-white/5"
                  }`}
                >
                  Get Started
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
