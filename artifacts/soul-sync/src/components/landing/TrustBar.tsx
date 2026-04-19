import { motion } from "framer-motion";

const BRANDS = ["Shopify", "Klaviyo", "HubSpot", "Figma", "Webflow", "Stripe"];

export function TrustBar() {
  return (
    <section className="py-12 border-y border-border/40 bg-card/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs font-medium text-muted-foreground uppercase tracking-widest mb-8"
        >
          Trusted by modern brands
        </motion.p>
        <div className="flex items-center justify-center gap-8 md:gap-16 flex-wrap">
          {BRANDS.map((brand, i) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors font-bold text-lg tracking-tight select-none"
            >
              {brand}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
