import { motion } from "framer-motion";
import { Link } from "wouter";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";
import { Check, Zap, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PRICING_TIERS } from "@/data/mock-data";

const COMPARISON = [
  { feature: "Video Generations/mo", starter: "5", growth: "30", scale: "Unlimited" },
  { feature: "AI Influencers Access", starter: "2", growth: "All", scale: "All + Custom" },
  { feature: "Video Resolution", starter: "720p", growth: "1080p", scale: "4K" },
  { feature: "Processing Speed", starter: "Standard (5-10 min)", growth: "Priority (< 2 min)", scale: "Instant" },
  { feature: "Custom Voice Cloning", starter: "—", growth: "Yes", scale: "Yes" },
  { feature: "API Access", starter: "—", growth: "—", scale: "Yes" },
  { feature: "Create Custom Influencer", starter: "—", growth: "—", scale: "Yes" },
  { feature: "White-label", starter: "—", growth: "—", scale: "Yes" },
  { feature: "Support", starter: "Email", growth: "24/7 Chat", scale: "Dedicated Manager" },
];

const FAQS = [
  { q: "Can I change plans at any time?", a: "Yes. You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle." },
  { q: "What happens when I hit my generation limit?", a: "You'll receive a notification when you're at 80% usage. You can purchase additional generation credits or upgrade your plan anytime." },
  { q: "Is there a free trial?", a: "Your first 5 videos are completely free — no credit card required. See the magic before you commit." },
  { q: "Do unused credits roll over?", a: "Monthly generation credits do not roll over, but any one-time credits you purchase remain valid for 12 months." },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-6">
              Simple Pricing
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Transparent pricing.
              <span className="block text-primary">No surprises.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl mx-auto">
              Start free with 5 videos. Scale to unlimited when you're ready.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PRICING_TIERS.map((tier, i) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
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
                  <div className="text-5xl font-black text-foreground">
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
                  <Button className={`w-full ${tier.highlight ? "bg-gradient-to-r from-primary to-violet-500 text-white border-0 shadow-lg shadow-primary/25" : "bg-card border border-border/60 hover:bg-white/5 text-foreground"}`}>
                    Get Started
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-card/20">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-10">Feature Comparison</h2>
          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/40">
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">Feature</th>
                  <th className="text-center py-3 px-4 text-foreground font-semibold">Starter</th>
                  <th className="text-center py-3 px-4 text-primary font-semibold">Growth</th>
                  <th className="text-center py-3 px-4 text-foreground font-semibold">Scale</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr key={i} className={`border-b border-border/20 ${i % 2 === 0 ? "bg-card/30" : ""}`}>
                    <td className="py-3 px-4 text-muted-foreground">{row.feature}</td>
                    <td className="py-3 px-4 text-center text-muted-foreground">{row.starter === "—" ? <span className="text-border">—</span> : row.starter}</td>
                    <td className="py-3 px-4 text-center text-primary font-medium">{row.growth === "—" ? <span className="text-border">—</span> : row.growth}</td>
                    <td className="py-3 px-4 text-center text-muted-foreground">{row.scale === "—" ? <span className="text-border">—</span> : row.scale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="flex items-center gap-2 justify-center mb-10">
            <HelpCircle size={20} className="text-primary" />
            <h2 className="text-2xl font-bold">Pricing FAQs</h2>
          </div>
          <Accordion type="single" collapsible className="flex flex-col gap-3">
            {FAQS.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="glass border border-white/10 rounded-xl px-6 hover:border-primary/30 transition-colors">
                <AccordionTrigger className="text-left font-medium hover:no-underline hover:text-primary py-5">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm pb-5">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Footer />
    </div>
  );
}
