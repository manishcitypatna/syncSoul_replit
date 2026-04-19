import { motion } from "framer-motion";
import { Link } from "wouter";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Briefcase, Video, Rocket, ArrowRight, CheckCircle } from "lucide-react";
import { USE_CASES } from "@/data/mock-data";

const ICON_MAP: Record<string, React.ElementType> = {
  "shopping-cart": ShoppingCart,
  "briefcase": Briefcase,
  "video": Video,
  "rocket": Rocket,
};

const DETAILS = [
  {
    id: "ecommerce",
    benefits: ["Generate 100+ product videos per month", "A/B test formats automatically", "Works with Shopify, WooCommerce, Amazon", "Perfect for seasonal campaigns"],
    color: "from-violet-500 to-purple-600",
  },
  {
    id: "agencies",
    benefits: ["Manage multiple brand clients at once", "Deliver content at 10x the speed", "White-label reports and exports", "API access for custom workflows"],
    color: "from-blue-500 to-violet-500",
  },
  {
    id: "creators",
    benefits: ["Repurpose your content effortlessly", "Your face, AI-powered always-on", "Scale beyond 24 hours per day", "Multiple niche personas"],
    color: "from-pink-500 to-rose-500",
  },
  {
    id: "startups",
    benefits: ["Explain complex products simply", "Cheap as a weekend subscription", "Ship campaigns same-day", "Integrate via API into product"],
    color: "from-emerald-500 to-teal-600",
  },
];

export default function UseCasesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-6">
              Use Cases
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Built for every
              <span className="block text-primary">type of creator</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl mx-auto">
              Whether you're a solo brand or a multi-client agency, Soul Sync scales with you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Use Cases Grid */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {USE_CASES.map((uc, i) => {
              const Icon = ICON_MAP[uc.icon] || Rocket;
              const detail = DETAILS.find(d => d.id === uc.id)!;
              return (
                <motion.div
                  key={uc.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass border border-white/10 rounded-2xl p-8 hover:border-primary/30 transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${detail.color} flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{uc.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{uc.description}</p>
                  <ul className="flex flex-col gap-2 mb-6">
                    {detail.benefits.map(b => (
                      <li key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle size={14} className="text-primary flex-shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link href="/auth/signup">
                    <Button variant="outline" size="sm" className="border-primary/30 text-primary hover:bg-primary/10 gap-2">
                      Get Started
                      <ArrowRight size={14} />
                    </Button>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-card/20">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to start creating?</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">Join thousands of brands already using Soul Sync to dominate their content game.</p>
            <Link href="/auth/signup">
              <Button size="lg" className="bg-gradient-to-r from-primary to-violet-500 text-white border-0 shadow-lg shadow-primary/25 gap-2">
                Start for Free
                <ArrowRight size={18} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
