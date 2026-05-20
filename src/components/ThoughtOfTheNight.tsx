import { motion } from "framer-motion";
import { thoughtOfTheNight } from "../data/content";

export function ThoughtOfTheNight() {
  return (
    <section className="relative px-6 py-20 md:px-10 md:py-28">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="mx-auto max-w-3xl rounded-sm border border-cream/10 bg-charcoal-light/50 px-8 py-16 text-center md:px-16 md:py-20"
      >
        <p className="font-display text-xs tracking-[0.3em] text-accent-glow uppercase">
          Thought of the Night
        </p>
        <blockquote className="mt-8 font-serif text-xl leading-relaxed font-light italic text-cream md:text-2xl md:leading-relaxed">
          &ldquo;{thoughtOfTheNight.line}&rdquo;
        </blockquote>
        <p className="mt-8 text-sm tracking-[0.15em] text-cream-muted">
          — {thoughtOfTheNight.poemTitle}
          <span className="text-cream-muted/60"> · {thoughtOfTheNight.date}</span>
        </p>
      </motion.div>
    </section>
  );
}
