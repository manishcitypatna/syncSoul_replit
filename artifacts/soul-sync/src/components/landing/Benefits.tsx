import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Zap, DollarSign, Infinity } from "lucide-react";

const BENEFITS = [
  { icon: Zap, num: 10, suffix: "x", label: "Faster Content", desc: "From concept to published video in under 2 minutes flat.", color: "text-violet-400" },
  { icon: DollarSign, num: 80, suffix: "%", label: "Cost Reduction", desc: "Save thousands per month vs hiring real influencers.", color: "text-emerald-400" },
  { icon: Infinity, num: null, suffix: "", label: "Unlimited Scale", desc: "Generate as many variations as you need, any time.", color: "text-blue-400" },
];

function CountUp({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        setStarted(true);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1500;
    const steps = 30;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [started, target]);

  return <span ref={ref}>{count}</span>;
}

export function Benefits() {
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
            The numbers speak
            <span className="text-primary"> for themselves</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BENEFITS.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass border border-white/10 rounded-3xl p-8 text-center hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon size={28} className={b.color} />
                  </div>
                </div>
                <div className={`text-5xl font-black mb-2 ${b.color}`}>
                  {b.num !== null ? (
                    <><CountUp target={b.num} />{b.suffix}</>
                  ) : (
                    <Icon size={48} className={b.color} />
                  )}
                </div>
                <div className="text-xl font-bold text-foreground mb-3">{b.label}</div>
                <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
