import { motion } from "framer-motion";

export function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView();
  };

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center md:px-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(139,115,85,0.06)_0%,_transparent_70%)]" />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.4 }}
        className="mb-6 font-display text-xs tracking-[0.35em] text-cream-muted uppercase md:text-sm"
      >
        Euphoric Literature
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="max-w-3xl font-display text-4xl leading-[1.2] font-normal text-cream md:text-6xl lg:text-7xl"
      >
        for the ones who feel everything too deeply.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="mt-8 max-w-md text-lg italic text-cream-soft md:text-xl"
      >
        gentle words for difficult nights.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="mt-14 flex flex-col gap-4 sm:flex-row sm:gap-6"
      >
        <button type="button" className="btn-primary" onClick={() => scrollTo("#archive")}>
          Read the Poems
        </button>
        <button type="button" className="btn-ghost" onClick={() => scrollTo("#request")}>
          Request a Custom Poem
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <span className="block h-12 w-px bg-gradient-to-b from-cream/40 to-transparent" />
      </motion.div>
    </section>
  );
}
