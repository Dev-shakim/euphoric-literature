import { motion } from "framer-motion";
import { emotionalRooms } from "../data/content";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export function EmotionalRooms() {
  return (
    <section id="rooms" className="relative px-6 py-28 md:px-10 md:py-36">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9 }}
        className="mx-auto max-w-6xl text-center"
      >
        <p className="font-display text-xs tracking-[0.3em] text-cream-muted uppercase">
          Emotional Rooms
        </p>
        <h2 className="mt-4 font-display text-3xl text-cream md:text-4xl">
          Choose where your heart needs to rest
        </h2>
        <div className="section-divider mt-8" />
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto mt-16 grid max-w-6xl gap-6 sm:grid-cols-2 lg:gap-8"
      >
        {emotionalRooms.map((room) => (
          <motion.article
            key={room.id}
            variants={item}
            className="group relative overflow-hidden rounded-sm border border-cream/8 bg-charcoal-light p-8 transition-colors duration-500 hover:border-cream/15 md:p-10"
          >
            <motion.div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${room.accent} opacity-0 transition-opacity duration-700 group-hover:opacity-100`}
            />
            <div className="relative">
              <h3 className="font-display text-2xl text-cream md:text-3xl">
                {room.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-cream-muted">
                {room.description}
              </p>
              <span className="mt-8 inline-block text-xs tracking-[0.2em] text-accent-glow uppercase opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                Enter the room →
              </span>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
