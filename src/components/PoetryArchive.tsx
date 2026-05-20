import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { samplePoems } from "../data/content";

type Poem = (typeof samplePoems)[number];
type RoomFilter = "All" | Poem["room"];

const roomFilters: RoomFilter[] = [
  "All",
  "Late Night Feelings",
  "Love Letters",
  "Healing",
  "Grief & Growth",
  "Gentle Rage",
  "Small Joys",
];

const poemMoodStyles: Record<
  RoomFilter,
  {
    card: string;
    glow: string;
    modal: string;
    accent: string;
    filter: string;
    filterActive: string;
    nav: string;
    progressShell: string;
    progressFill: CSSProperties;
    progressMarker: CSSProperties;
  }
> = {
  All: {
    card: "from-cream/10 via-charcoal-light/50 to-stone-950/70",
    glow: "bg-cream/10",
    modal: "from-stone-950/70 via-charcoal-light to-charcoal",
    accent: "text-cream/80",
    filter:
      "border-cream/15 bg-cream/10 text-cream-muted hover:border-cream/30 hover:bg-cream/15 hover:text-cream hover:shadow-[0_0_26px_rgba(239,218,178,0.16)]",
    filterActive:
      "border-cream/40 bg-cream/15 text-cream shadow-[0_0_30px_rgba(239,218,178,0.2)]",
    nav: "border-cream/15 bg-cream/10 hover:border-cream/30 hover:bg-cream/15 hover:shadow-[0_0_26px_rgba(239,218,178,0.16)]",
    progressShell: "border-cream/15 bg-cream/10 shadow-[0_0_38px_rgba(239,218,178,0.08)]",
    progressFill: {
      background:
        "linear-gradient(90deg, rgba(239,218,178,0.1), rgba(239,218,178,0.76), rgba(255,246,220,0.9))",
      boxShadow: "0 0 24px rgba(239,218,178,0.3)",
    },
    progressMarker: {
      background: "rgb(239,218,178)",
      borderColor: "rgba(255,246,220,0.72)",
      boxShadow: "0 0 28px rgba(239,218,178,0.5)",
    },
  },
  "Love Letters": {
    card: "from-rose-950/55 via-charcoal-light/50 to-stone-950/70",
    glow: "bg-rose-300/10",
    modal: "from-rose-950/60 via-charcoal-light to-charcoal",
    accent: "text-rose-200/80",
    filter:
      "border-rose-200/20 bg-rose-500/10 text-rose-100/75 hover:border-rose-200/40 hover:bg-rose-400/15 hover:text-rose-50 hover:shadow-[0_0_28px_rgba(251,113,133,0.18)]",
    filterActive:
      "border-rose-200/50 bg-rose-400/20 text-rose-50 shadow-[0_0_34px_rgba(251,113,133,0.24)]",
    nav: "border-rose-200/20 bg-rose-500/10 hover:border-rose-200/40 hover:bg-rose-400/15 hover:shadow-[0_0_28px_rgba(251,113,133,0.18)]",
    progressShell: "border-rose-200/20 bg-rose-500/10 shadow-[0_0_38px_rgba(251,113,133,0.08)]",
    progressFill: {
      background:
        "linear-gradient(90deg, rgba(251,113,133,0.08), rgba(253,164,175,0.66), rgba(255,228,230,0.88))",
      boxShadow: "0 0 26px rgba(251,113,133,0.26)",
    },
    progressMarker: {
      background: "rgb(253,164,175)",
      borderColor: "rgba(255,228,230,0.72)",
      boxShadow: "0 0 30px rgba(251,113,133,0.48)",
    },
  },
  Healing: {
    card: "from-emerald-950/45 via-charcoal-light/50 to-stone-950/70",
    glow: "bg-emerald-200/10",
    modal: "from-emerald-950/55 via-charcoal-light to-charcoal",
    accent: "text-emerald-100/80",
    filter:
      "border-emerald-100/20 bg-emerald-400/10 text-emerald-50/75 hover:border-emerald-100/40 hover:bg-emerald-300/15 hover:text-emerald-50 hover:shadow-[0_0_28px_rgba(110,231,183,0.16)]",
    filterActive:
      "border-emerald-100/50 bg-emerald-300/20 text-emerald-50 shadow-[0_0_34px_rgba(110,231,183,0.22)]",
    nav: "border-emerald-100/20 bg-emerald-400/10 hover:border-emerald-100/40 hover:bg-emerald-300/15 hover:shadow-[0_0_28px_rgba(110,231,183,0.16)]",
    progressShell: "border-emerald-100/20 bg-emerald-400/10 shadow-[0_0_38px_rgba(110,231,183,0.08)]",
    progressFill: {
      background:
        "linear-gradient(90deg, rgba(110,231,183,0.08), rgba(167,243,208,0.64), rgba(236,253,245,0.86))",
      boxShadow: "0 0 26px rgba(110,231,183,0.25)",
    },
    progressMarker: {
      background: "rgb(167,243,208)",
      borderColor: "rgba(236,253,245,0.72)",
      boxShadow: "0 0 30px rgba(110,231,183,0.46)",
    },
  },
  "Late Night Feelings": {
    card: "from-indigo-950/55 via-charcoal-light/50 to-black",
    glow: "bg-indigo-300/10",
    modal: "from-indigo-950/60 via-charcoal-light to-black",
    accent: "text-indigo-100/80",
    filter:
      "border-indigo-100/20 bg-indigo-500/10 text-indigo-50/75 hover:border-indigo-100/40 hover:bg-indigo-400/15 hover:text-indigo-50 hover:shadow-[0_0_28px_rgba(165,180,252,0.16)]",
    filterActive:
      "border-indigo-100/50 bg-indigo-400/20 text-indigo-50 shadow-[0_0_34px_rgba(165,180,252,0.22)]",
    nav: "border-indigo-100/20 bg-indigo-500/10 hover:border-indigo-100/40 hover:bg-indigo-400/15 hover:shadow-[0_0_28px_rgba(165,180,252,0.16)]",
    progressShell: "border-indigo-100/20 bg-indigo-500/10 shadow-[0_0_38px_rgba(165,180,252,0.08)]",
    progressFill: {
      background:
        "linear-gradient(90deg, rgba(165,180,252,0.08), rgba(199,210,254,0.62), rgba(238,242,255,0.84))",
      boxShadow: "0 0 26px rgba(165,180,252,0.25)",
    },
    progressMarker: {
      background: "rgb(199,210,254)",
      borderColor: "rgba(238,242,255,0.72)",
      boxShadow: "0 0 30px rgba(165,180,252,0.46)",
    },
  },
  "Grief & Growth": {
    card: "from-amber-950/45 via-charcoal-light/50 to-zinc-950",
    glow: "bg-amber-200/10",
    modal: "from-amber-950/55 via-charcoal-light to-charcoal",
    accent: "text-amber-100/80",
    filter:
      "border-amber-100/20 bg-amber-400/10 text-amber-50/75 hover:border-amber-100/40 hover:bg-amber-300/15 hover:text-amber-50 hover:shadow-[0_0_28px_rgba(252,211,77,0.16)]",
    filterActive:
      "border-amber-100/50 bg-amber-300/20 text-amber-50 shadow-[0_0_34px_rgba(252,211,77,0.22)]",
    nav: "border-amber-100/20 bg-amber-400/10 hover:border-amber-100/40 hover:bg-amber-300/15 hover:shadow-[0_0_28px_rgba(252,211,77,0.16)]",
    progressShell: "border-amber-100/20 bg-amber-400/10 shadow-[0_0_38px_rgba(252,211,77,0.08)]",
    progressFill: {
      background:
        "linear-gradient(90deg, rgba(252,211,77,0.08), rgba(253,230,138,0.64), rgba(254,243,199,0.86))",
      boxShadow: "0 0 26px rgba(252,211,77,0.24)",
    },
    progressMarker: {
      background: "rgb(253,230,138)",
      borderColor: "rgba(254,243,199,0.72)",
      boxShadow: "0 0 30px rgba(252,211,77,0.44)",
    },
  },
  "Gentle Rage": {
    card: "from-red-950/60 via-charcoal-light/45 to-black",
    glow: "bg-red-300/10",
    modal: "from-red-950/65 via-charcoal-light to-black",
    accent: "text-red-100/80",
    filter:
      "border-red-100/20 bg-red-500/10 text-red-50/75 hover:border-red-100/40 hover:bg-red-400/15 hover:text-red-50 hover:shadow-[0_0_28px_rgba(248,113,113,0.17)]",
    filterActive:
      "border-red-100/50 bg-red-400/20 text-red-50 shadow-[0_0_34px_rgba(248,113,113,0.23)]",
    nav: "border-red-100/20 bg-red-500/10 hover:border-red-100/40 hover:bg-red-400/15 hover:shadow-[0_0_28px_rgba(248,113,113,0.17)]",
    progressShell: "border-red-100/20 bg-red-500/10 shadow-[0_0_38px_rgba(248,113,113,0.08)]",
    progressFill: {
      background:
        "linear-gradient(90deg, rgba(248,113,113,0.08), rgba(252,165,165,0.64), rgba(254,226,226,0.86))",
      boxShadow: "0 0 26px rgba(248,113,113,0.25)",
    },
    progressMarker: {
      background: "rgb(252,165,165)",
      borderColor: "rgba(254,226,226,0.72)",
      boxShadow: "0 0 30px rgba(248,113,113,0.46)",
    },
  },
  "Small Joys": {
    card: "from-yellow-900/35 via-stone-900/55 to-charcoal-light/70",
    glow: "bg-yellow-100/15",
    modal: "from-yellow-900/40 via-stone-900 to-charcoal",
    accent: "text-yellow-100/85",
    filter:
      "border-yellow-100/20 bg-yellow-300/10 text-yellow-50/75 hover:border-yellow-100/40 hover:bg-yellow-200/15 hover:text-yellow-50 hover:shadow-[0_0_28px_rgba(254,240,138,0.16)]",
    filterActive:
      "border-yellow-100/50 bg-yellow-200/20 text-yellow-50 shadow-[0_0_34px_rgba(254,240,138,0.22)]",
    nav: "border-yellow-100/20 bg-yellow-300/10 hover:border-yellow-100/40 hover:bg-yellow-200/15 hover:shadow-[0_0_28px_rgba(254,240,138,0.16)]",
    progressShell: "border-yellow-100/20 bg-yellow-300/10 shadow-[0_0_38px_rgba(254,240,138,0.08)]",
    progressFill: {
      background:
        "linear-gradient(90deg, rgba(254,240,138,0.08), rgba(254,249,195,0.66), rgba(254,252,232,0.86))",
      boxShadow: "0 0 26px rgba(254,240,138,0.24)",
    },
    progressMarker: {
      background: "rgb(254,249,195)",
      borderColor: "rgba(254,252,232,0.72)",
      boxShadow: "0 0 30px rgba(254,240,138,0.44)",
    },
  },
};

const archiveNavButtonClass =
  "inline-flex items-center justify-center rounded-full border border-cream/15 bg-charcoal-light/35 px-5 py-3 font-display text-[0.65rem] tracking-[0.22em] text-cream/80 uppercase shadow-2xl shadow-black/25 backdrop-blur-xl transition-all duration-300 hover:border-cream/30 hover:bg-cream/15 hover:text-cream disabled:cursor-not-allowed disabled:opacity-30 md:min-h-28 md:w-32 md:px-4";

export function PoetryArchive() {
  const archiveRef = useRef<HTMLDivElement>(null);
  const poemRefs = useRef<Array<HTMLElement | null>>([]);
  const wheelLockRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const [selectedPoem, setSelectedPoem] = useState<Poem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeRoom, setActiveRoom] = useState<RoomFilter>("All");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const filteredPoems =
    activeRoom === "All"
      ? samplePoems
      : samplePoems.filter((poem) => poem.room === activeRoom);
  const progressPercent =
    filteredPoems.length > 1
      ? (activeIndex / (filteredPoems.length - 1)) * 100
      : 0;
  const activePoem = filteredPoems[activeIndex];
  const activeArchiveStyle = poemMoodStyles[activeRoom];
  const canGoPrevious = activeIndex > 0;
  const canGoNext = activeIndex < filteredPoems.length - 1;

  const changeRoomFilter = (room: RoomFilter) => {
    setActiveRoom(room);
    setActiveIndex(0);
    setHoveredIndex(null);
    wheelLockRef.current = false;

    window.requestAnimationFrame(() => {
      archiveRef.current?.scrollTo({ left: 0, behavior: "smooth" });
    });
  };

  const goToPoem = (index: number) => {
    if (filteredPoems.length === 0) {
      return;
    }

    const nextIndex = Math.max(0, Math.min(index, filteredPoems.length - 1));
    const archive = archiveRef.current;
    const poem = poemRefs.current[nextIndex];

    if (!archive || !poem) {
      return;
    }

    const left =
      poem.offsetLeft - archive.offsetLeft - (archive.clientWidth - poem.clientWidth) / 2;

    setActiveIndex(nextIndex);
    archive.scrollTo({ left, behavior: "smooth" });
  };

  const syncActivePoem = () => {
    const archive = archiveRef.current;

    if (!archive) {
      return;
    }

    const archiveCenter = archive.scrollLeft + archive.clientWidth / 2;
    const activePoemRefs = poemRefs.current.slice(0, filteredPoems.length);
    const closestIndex = activePoemRefs.reduce((closest, poem, index) => {
      if (!poem) {
        return closest;
      }

      const poemCenter = poem.offsetLeft + poem.clientWidth / 2;
      const closestPoem = activePoemRefs[closest];
      const closestCenter = closestPoem
        ? closestPoem.offsetLeft + closestPoem.clientWidth / 2
        : 0;

      return Math.abs(poemCenter - archiveCenter) <
        Math.abs(closestCenter - archiveCenter)
        ? index
        : closest;
    }, 0);

    setActiveIndex(closestIndex);
  };

  const handlePointerEnter = (
    event: React.PointerEvent<HTMLElement>,
    index: number,
  ) => {
    if (event.pointerType === "mouse") {
      setHoveredIndex(index);
    }
  };

  useEffect(() => {
    const archive = archiveRef.current;

    if (!archive) {
      return;
    }

    const moveOnePoem = (event: WheelEvent) => {
      if (
        event.deltaY === 0 ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
      ) {
        return;
      }

      const nextIndex = activeIndex + (event.deltaY > 0 ? 1 : -1);
      const canMove =
        nextIndex >= 0 && nextIndex < filteredPoems.length;

      if (!canMove && !wheelLockRef.current) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      if (wheelLockRef.current || !canMove) {
        return;
      }

      wheelLockRef.current = true;
      goToPoem(nextIndex);

      window.setTimeout(() => {
        wheelLockRef.current = false;
      }, 650);
    };

    archive.addEventListener("wheel", moveOnePoem, { passive: false });

    return () => {
      archive.removeEventListener("wheel", moveOnePoem);
    };
  }, [activeIndex, filteredPoems.length, goToPoem]);

  const handlePointerLeave = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") {
      setHoveredIndex(null);
    }
  };

  useEffect(() => {
    if (!selectedPoem) {
      return;
    }

    const scrollY = window.scrollY;
    const { body } = document;
    const originalBodyStyle = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
    };
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = originalBodyStyle.overflow;
      body.style.position = originalBodyStyle.position;
      body.style.top = originalBodyStyle.top;
      body.style.width = originalBodyStyle.width;
      body.style.paddingRight = originalBodyStyle.paddingRight;
      window.scrollTo(0, scrollY);
    };
  }, [selectedPoem]);

  return (
    <section
      id="archive"
      className="fairy-text-zone relative px-6 py-28 md:px-10 md:py-36"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="mx-auto max-w-6xl text-center"
      >
        <p className="font-display text-xs tracking-[0.3em] text-cream-muted uppercase">
          Poetry Archive
        </p>
        <h2 className="mt-4 font-display text-3xl text-cream md:text-4xl">
          Words left open for you
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm text-cream-muted">
          Use your mouse wheel, swipe, or hover a poem to move through the archive.
        </p>
        <div className="section-divider mt-8" />
      </motion.div>

      <div className="mx-auto mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-3 px-2">
        {roomFilters.map((room) => {
          const isActive = room === activeRoom;
          const moodStyle = poemMoodStyles[room];

          return (
            <button
              key={room}
              type="button"
              aria-pressed={isActive}
              onClick={() => changeRoomFilter(room)}
              className={`rounded-full border px-4 py-2 font-display text-[0.65rem] tracking-[0.22em] uppercase backdrop-blur-md transition-all duration-300 md:px-5 ${
                isActive
                  ? moodStyle.filterActive
                  : moodStyle.filter
              }`}
            >
              {room}
            </button>
          );
        })}
      </div>

      <div className="mx-auto mt-12 max-w-4xl px-2">
        <div
          className={`border px-5 py-4 shadow-2xl backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-500 md:px-7 ${activeArchiveStyle.progressShell}`}
          aria-label={`Archive progress${activePoem ? `, ${activePoem.title}` : ""}`}
        >
          <div className="flex flex-col gap-2 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
            <p className="font-display text-[0.65rem] tracking-[0.28em] text-cream-muted uppercase">
              Archive drift
            </p>
            <p
              className={`font-display text-xs tracking-[0.2em] uppercase transition-colors duration-500 ${activeArchiveStyle.accent}`}
            >
              {activeRoom === "All" ? activePoem?.room : activeRoom}
            </p>
          </div>
          <div className="relative mt-4 h-9">
            <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-cream/20 to-transparent" />
            <div
              className="absolute left-0 top-1/2 h-px -translate-y-1/2 transition-all duration-500"
              style={{ width: `${progressPercent}%`, ...activeArchiveStyle.progressFill }}
            />
            <div
              className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-500"
              style={{ left: `${progressPercent}%`, ...activeArchiveStyle.progressMarker }}
            />
            <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between">
              {filteredPoems.map((poem, index) => (
                <button
                  key={poem.id}
                  type="button"
                  aria-label={`Move to ${poem.title}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => goToPoem(index)}
                  className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "scale-125"
                      : "bg-cream/25 hover:bg-cream/60"
                  }`}
                  style={index === activeIndex ? activeArchiveStyle.progressMarker : undefined}
                />
              ))}
            </div>
          </div>
          <p className="mt-2 truncate text-center font-serif text-sm italic text-cream-soft/75">
            {activePoem?.title}
          </p>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl px-2">
        <div className="grid gap-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center">
          <button
            type="button"
            className={`${archiveNavButtonClass} ${activeArchiveStyle.nav} hidden md:inline-flex`}
            disabled={!canGoPrevious}
            onClick={() => goToPoem(activeIndex - 1)}
            aria-label="Previous poem"
          >
            Previous
          </button>

          <motion.div
            ref={archiveRef}
            onScroll={syncActivePoem}
            initial={prefersReducedMotion ? false : { opacity: 0.72, scale: 0.94, y: 34 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="archive-cinema-stage no-scrollbar flex min-w-0 snap-x snap-mandatory gap-6 overflow-x-auto px-[8vw] py-10 md:px-8 md:py-14"
            aria-label="Horizontal poetry archive"
          >
            {filteredPoems.map((poem, index) => {
              const isActive = index === activeIndex;
              const isHovered = hoveredIndex === index;
              const cardOffset = index - activeIndex;
              const cardDepth = Math.min(Math.abs(cardOffset), 2);
              const cardDirection = cardOffset < 0 ? 1 : -1;
              const sideScale = cardDepth === 1 ? 0.9 : 0.84;
              const hoveredSideScale = cardDepth === 1 ? 0.94 : 0.88;
              const rotateY = isActive
                ? 0
                : cardDirection * (cardDepth === 1 ? 10 : 16);
              const cardZIndex = isActive ? 30 : Math.max(10, 20 - cardDepth);

              return (
                <motion.article
                  key={poem.id}
                  ref={(element) => {
                    poemRefs.current[index] = element;
                  }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  animate={{
                    scale: prefersReducedMotion
                      ? isActive || isHovered
                        ? 1
                        : 0.98
                      : isActive
                        ? isHovered
                          ? 1.08
                          : 1.045
                        : isHovered
                          ? hoveredSideScale
                          : sideScale,
                    y: prefersReducedMotion
                      ? 0
                      : isActive
                        ? isHovered
                          ? -18
                          : -8
                        : isHovered
                          ? 8
                          : cardDepth === 1
                            ? 18
                            : 32,
                    rotateY: prefersReducedMotion
                      ? 0
                      : isHovered
                        ? rotateY * 0.72
                        : rotateY,
                    rotateX: prefersReducedMotion
                      ? 0
                      : isActive
                        ? isHovered
                          ? -2
                          : -1
                        : 0,
                  }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    opacity: {
                      duration: 0.8,
                      delay: Math.min(index * 0.04, 0.4),
                    },
                    scale: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                    y: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                    rotateY: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                    rotateX: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  }}
                  style={{
                    zIndex: cardZIndex,
                    transformStyle: "preserve-3d",
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={
                    isActive ? `Read ${poem.title}` : `Move to ${poem.title}`
                  }
                  onClick={() => {
                    if (isActive) {
                      setSelectedPoem(poem);
                      return;
                    }

                    goToPoem(index);
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " ") {
                      return;
                    }

                    event.preventDefault();

                    if (isActive) {
                      setSelectedPoem(poem);
                      return;
                    }

                    goToPoem(index);
                  }}
                  onPointerEnter={(event) => handlePointerEnter(event, index)}
                  onPointerLeave={handlePointerLeave}
                  onPointerDown={(event) => {
                    if (event.pointerType !== "mouse") {
                      setHoveredIndex(null);
                    }
                  }}
                  className={`archive-poem-card group relative flex min-h-[27rem] min-w-[74vw] cursor-pointer snap-center flex-col justify-between overflow-hidden border bg-gradient-to-br p-7 shadow-2xl shadow-black/20 transition-[border-color,opacity,box-shadow] duration-500 sm:min-w-[25rem] md:min-w-[31rem] md:p-8 ${
                    isHovered
                      ? "is-hovered border-cream/24 opacity-100 shadow-[0_30px_90px_rgba(0,0,0,0.48)]"
                      : isActive
                        ? "is-active border-cream/22 opacity-100 shadow-[0_36px_110px_rgba(0,0,0,0.5)]"
                        : cardDepth === 1
                          ? "border-cream/8 opacity-55"
                          : "border-cream/6 opacity-35"
                  } ${poemMoodStyles[poem.room]?.card ?? "from-charcoal-light/50 to-charcoal"}`}
                >
                  <div
                    className={`pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full blur-3xl transition-opacity duration-500 ${
                      isHovered ? "opacity-100" : "opacity-0"
                    } ${poemMoodStyles[poem.room]?.glow ?? "bg-cream/10"}`}
                  />
                  <div className="relative">
                    <p
                      className={`text-xs tracking-[0.2em] uppercase ${
                        poemMoodStyles[poem.room]?.accent ?? "text-accent"
                      }`}
                    >
                      {poem.room}
                    </p>
                    <h3 className="mt-3 font-display text-2xl text-cream">
                      {poem.title}
                    </h3>
                    <div className="mt-6 space-y-1 font-serif text-base leading-relaxed text-cream-soft md:text-lg">
                      {poem.excerpt.slice(0, 7).map((line, i) => (
                        <p key={i} className="italic">
                          {line}
                        </p>
                      ))}
                      {poem.excerpt.length > 10 && (
                        <p className="pt-3 text-cream-muted/70">...</p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="relative mt-8 self-start font-display text-xs tracking-[0.24em] text-accent-glow uppercase transition-colors duration-300 hover:text-cream"
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedPoem(poem);
                    }}
                  >
                    Read full poem
                  </button>
                </motion.article>
              );
            })}
          </motion.div>

          <button
            type="button"
            className={`${archiveNavButtonClass} ${activeArchiveStyle.nav} hidden md:inline-flex`}
            disabled={!canGoNext}
            onClick={() => goToPoem(activeIndex + 1)}
            aria-label="Next poem"
          >
            Next
          </button>

          <div className="flex items-center gap-3 md:hidden">
            <button
              type="button"
              className={`${archiveNavButtonClass} ${activeArchiveStyle.nav} min-w-0 flex-1`}
              disabled={!canGoPrevious}
              onClick={() => goToPoem(activeIndex - 1)}
              aria-label="Previous poem"
            >
              Previous
            </button>
            <button
              type="button"
              className={`${archiveNavButtonClass} ${activeArchiveStyle.nav} min-w-0 flex-1`}
              disabled={!canGoNext}
              onClick={() => goToPoem(activeIndex + 1)}
              aria-label="Next poem"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {selectedPoem && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden overscroll-none bg-charcoal/90 px-6 py-10 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="full-poem-title"
          onClick={() => setSelectedPoem(null)}
          onWheel={(event) => {
            event.preventDefault();
            event.stopPropagation();
          }}
          onTouchMove={(event) => {
            event.preventDefault();
            event.stopPropagation();
          }}
        >
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`no-scrollbar max-h-[86vh] w-full max-w-2xl overflow-y-auto overscroll-contain border border-cream/10 bg-gradient-to-br p-8 shadow-2xl md:p-12 ${
              poemMoodStyles[selectedPoem.room]?.modal ??
              "from-charcoal-light to-charcoal"
            }`}
            onClick={(event) => event.stopPropagation()}
            onWheel={(event) => event.stopPropagation()}
            onTouchMove={(event) => event.stopPropagation()}
          >
            <p
              className={`text-xs tracking-[0.2em] uppercase ${
                poemMoodStyles[selectedPoem.room]?.accent ?? "text-accent"
              }`}
            >
              {selectedPoem.room}
            </p>
            <h3
              id="full-poem-title"
              className="mt-3 font-display text-3xl text-cream"
            >
              {selectedPoem.title}
            </h3>
            <div className="mt-8 space-y-1 font-serif text-lg leading-relaxed text-cream-soft">
              {selectedPoem.excerpt.map((line, i) => (
                <p key={i} className="italic">
                  {line}
                </p>
              ))}
            </div>
            <button
              type="button"
              className="mt-10 font-display text-xs tracking-[0.24em] text-cream-muted uppercase transition-colors duration-300 hover:text-cream"
              onClick={() => setSelectedPoem(null)}
            >
              Close
            </button>
          </motion.article>
        </div>
      )}
    </section>
  );
}
