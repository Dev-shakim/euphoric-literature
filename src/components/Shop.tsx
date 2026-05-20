import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { shopItems } from "../data/content";
import { CardsRequestForm } from "./CardsRequestForm";
import { CustomPoemForm } from "./CustomPoemForm";

type RequestKind = "poem" | "cards";

export function Shop() {
  const [customPoemItem, ...shopTeaserItems] = shopItems;
  const cardsItem = shopTeaserItems.find((item) => item.name === "Cards");
  const comingSoonItems = shopTeaserItems.filter((item) => item.name !== "Cards");
  const [activeRequest, setActiveRequest] = useState<RequestKind | null>(null);
  const requestRef = useRef<HTMLDivElement | null>(null);

  const scrollToRequest = (requestKind: RequestKind) => {
    setActiveRequest(requestKind);
    requestAnimationFrame(() => {
      requestRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const hideRequest = () => {
    setActiveRequest(null);
  };

  const requestContent =
    activeRequest === "cards"
      ? {
          eyebrow: "Cards",
          title: "Request keepsake words for a card",
          description: "Share the occasion and the heart behind it. I will shape the words with care.",
          ariaLabel: "Hide cards request form",
          form: <CardsRequestForm />,
        }
      : {
          eyebrow: "Custom Poems",
          title: "Request a poem written for you",
          description: "Share your story, and I will write something only for you.",
          ariaLabel: "Hide custom poem request form",
          form: <CustomPoemForm />,
        };

  return (
    <section id="shop" className="relative overflow-hidden px-6 py-28 md:px-10 md:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-10 mx-auto h-72 max-w-5xl rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-1/2 bg-[radial-gradient(ellipse_at_center,_rgba(245,240,232,0.055)_0%,_transparent_68%)]" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="relative mx-auto max-w-6xl text-center"
      >
        <p className="font-display text-xs tracking-[0.38em] text-accent-glow uppercase">
          The Shop Atelier
        </p>
        <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl leading-tight text-cream md:text-6xl">
          Keepsake words for the ones you love deeply.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream-muted md:text-xl">
          Begin with a custom poem or card wording shaped from your story, then
          later explore printed goods made to carry that tenderness into the room.
        </p>
        <span className="mt-6 inline-block rounded-sm border border-accent/40 bg-accent/10 px-5 py-2 text-xs tracking-[0.28em] text-accent-glow uppercase shadow-[0_0_32px_rgba(139,115,85,0.16)]">
          Custom requests now open
        </span>
        <div className="section-divider mt-10" />
      </motion.div>

      <div className="relative mx-auto mt-16 grid max-w-6xl gap-5 lg:grid-cols-[1.25fr_1fr] lg:items-stretch">
        <motion.button
          type="button"
          onClick={() => scrollToRequest("poem")}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="group relative overflow-hidden rounded-sm border border-accent/40 bg-gradient-to-br from-cream/10 via-charcoal-light/70 to-accent/10 p-8 text-left shadow-[0_24px_90px_rgba(0,0,0,0.36)] transition-all duration-500 hover:-translate-y-1 hover:border-accent-glow/70 hover:shadow-[0_28px_110px_rgba(139,115,85,0.18)] focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-charcoal md:p-10"
        >
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_12%,_rgba(245,240,232,0.16),_transparent_32%)] opacity-75 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cream/40 to-transparent" />
          <span className="relative inline-flex rounded-full border border-accent/40 bg-charcoal/40 px-4 py-1.5 font-display text-[0.65rem] tracking-[0.25em] text-accent-glow uppercase">
            First Offering
          </span>
          <span className="relative mt-10 block font-display text-3xl leading-tight text-cream md:text-5xl">
            {customPoemItem.name}
          </span>
          <span className="relative mt-5 block max-w-xl text-lg leading-relaxed text-cream-soft md:text-xl">
            {customPoemItem.description} Share the person, feeling, occasion, or
            memory, and request a poem written with care.
          </span>
          <span className="relative mt-10 inline-flex items-center gap-3 font-display text-xs tracking-[0.22em] text-cream uppercase">
            Begin Your Request
            <span aria-hidden="true" className="h-px w-10 bg-accent-glow transition-all duration-500 group-hover:w-16" />
          </span>
        </motion.button>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {cardsItem && (
            <motion.button
              type="button"
              onClick={() => scrollToRequest("cards")}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="group relative overflow-hidden border border-accent/30 bg-charcoal-light/45 p-6 text-center transition-all duration-500 hover:-translate-y-0.5 hover:border-accent-glow/60 hover:bg-accent/10 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-charcoal md:p-7 lg:text-left"
            >
              <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,_rgba(245,240,232,0.12),_transparent_34%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="relative font-display text-[0.62rem] tracking-[0.24em] text-accent-glow uppercase">
                Request Open
              </span>
              <span className="relative mt-3 block font-display text-lg text-cream">
                {cardsItem.name}
              </span>
              <span className="relative mt-2 block text-sm leading-relaxed text-cream-muted">
                Keepsake words for the ones you love deeply.
              </span>
              <span className="relative mt-6 inline-flex items-center justify-center gap-3 font-display text-[0.62rem] tracking-[0.2em] text-cream uppercase lg:justify-start">
                Request A Card
                <span aria-hidden="true" className="h-px w-8 bg-accent-glow transition-all duration-500 group-hover:w-12" />
              </span>
            </motion.button>
          )}

          {comingSoonItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.12 + index * 0.08 }}
              className="border border-cream/6 bg-charcoal-light/30 p-6 text-center opacity-70 transition-all duration-500 hover:border-cream/12 hover:opacity-90 md:p-7 lg:text-left"
            >
              <p className="font-display text-[0.62rem] tracking-[0.24em] text-cream-muted/70 uppercase">
                Coming Soon
              </p>
              <h3 className="mt-3 font-display text-lg text-cream">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream-muted">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeRequest && (
          <motion.div
            key={activeRequest}
            ref={requestRef}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            id="request"
            className="relative mx-auto mt-24 scroll-mt-24 max-w-6xl"
          >
            <button
              type="button"
              onClick={hideRequest}
              className="absolute right-0 -top-12 rounded-full border border-cream/10 bg-charcoal-light/70 px-4 py-2 font-display text-[0.62rem] tracking-[0.2em] text-cream-muted uppercase transition-all duration-300 hover:border-accent/50 hover:text-cream focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-charcoal"
              aria-label={requestContent.ariaLabel}
            >
              Close
            </button>
            <div className="text-center">
              <p className="font-display text-xs tracking-[0.3em] text-cream-muted uppercase">
                {requestContent.eyebrow}
              </p>
              <h3 className="mt-4 font-display text-2xl text-cream md:text-3xl">
                {requestContent.title}
              </h3>
              <p className="mx-auto mt-4 max-w-md text-sm text-cream-muted">
                {requestContent.description}
              </p>
              <div className="section-divider mt-8" />
            </div>
            <div className="mt-12">
              {requestContent.form}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
