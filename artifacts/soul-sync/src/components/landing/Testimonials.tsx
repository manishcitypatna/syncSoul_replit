import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/mock-data";

const EXTRA_TESTIMONIALS = [
  {
    id: 4,
    quote: "We cut our influencer budget by $40,000 in the first quarter. The AI-generated content outperforms our real influencer content by 2x.",
    author: "Marcus Williams",
    role: "Head of Marketing, PureForm",
  },
  {
    id: 5,
    quote: "The quality is jaw-dropping. Customers can't tell the difference. Our conversion rates have never been higher.",
    author: "Priya Sharma",
    role: "E-commerce Director, Velvet Co",
  },
];

const ALL_TESTIMONIALS = [...TESTIMONIALS, ...EXTRA_TESTIMONIALS];

export function Testimonials() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Brands already
            <span className="text-primary"> winning with Soul Sync</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
              className="glass border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 flex flex-col"
            >
              <Quote size={24} className="text-primary/40 mb-4" />
              <p className="text-foreground/90 text-sm leading-relaxed mb-6 flex-1">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-violet-500/30 flex items-center justify-center text-primary font-bold text-sm border border-primary/20">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-sm text-foreground">{t.author}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
