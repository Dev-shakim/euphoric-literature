export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="fairy-text-zone border-t border-cream/10 px-6 py-8 text-center md:px-10">
      <div className="mx-auto max-w-6xl space-y-3 text-sm text-cream-muted">
        <p className="font-display tracking-[0.12em]">
          &copy; {year} Euphoric Literature
        </p>
        <p className="font-serif italic text-cream-soft">
          gentle words for difficult nights.
        </p>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-display text-xs tracking-[0.16em]">
          <a
            href="https://instagram.com/EuphoricLiterature"
            className="transition-colors duration-300 hover:text-cream"
          >
            Instagram @EuphoricLiterature
          </a>
          <a
            href="https://www.tiktok.com/@EuphoricLiterature"
            className="transition-colors duration-300 hover:text-cream"
          >
            TikTok @EuphoricLiterature
          </a>
        </div>
      </div>
    </footer>
  );
}
