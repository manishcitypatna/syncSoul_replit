import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS } from "@/data/mock-data";

const EXTRA_FAQS = [
  {
    question: "Do I need any technical skills?",
    answer: "None at all. Our platform is designed for marketers and brand owners. If you can type a product description, you can create a video."
  },
  {
    question: "What languages are supported?",
    answer: "We currently support 12 languages including English, Spanish, French, German, Mandarin, Japanese, Portuguese, and more."
  },
  {
    question: "Can I white-label the platform?",
    answer: "Yes! Agency plans include white-labeling so you can present AI-generated content directly under your own branding."
  },
  {
    question: "How is my data kept private?",
    answer: "All uploaded content and generated videos are stored with AES-256 encryption. We never use your data to train other brands' content."
  },
];

const ALL_FAQS = [...FAQS, ...EXTRA_FAQS];

export function FAQ() {
  return (
    <section className="py-24 bg-card/20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Frequently asked questions
          </h2>
          <p className="text-muted-foreground">Everything you need to know about Soul Sync.</p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="flex flex-col gap-3">
            {ALL_FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <AccordionItem
                  value={`item-${i}`}
                  className="glass border border-white/10 rounded-xl px-6 hover:border-primary/30 transition-colors data-[state=open]:border-primary/30"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline hover:text-primary transition-colors py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
