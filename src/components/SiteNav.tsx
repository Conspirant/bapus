import { useEffect, useState } from "react";
import { navLinks } from "@/data/site-content";
import { cn } from "@/lib/utils";
import schoolBanner from "@/assets/school-banner.png";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 120 && y > lastY) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-border bg-paper/90 backdrop-blur-sm" : "border-b border-transparent",
        hidden && "-translate-y-full",
      )}
    >
      <div className="bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-5 py-3 sm:px-8 sm:py-4">
          <img
            src={schoolBanner}
            alt="General Thimayya Public School, sponsored by Kodava Samaja Madikeri"
            className="h-16 w-auto max-w-full object-contain sm:h-28"
            width={768}
            height={170}
          />
        </div>
        <div className="border-t border-paper/15 bg-saffron">
          <p className="mx-auto max-w-6xl px-5 py-2 text-center font-display text-sm italic tracking-tight text-paper sm:px-8 sm:text-xl">
            Bloom the knowledge with blue
            <span className="mx-2 hidden opacity-50 sm:inline">·</span>
            <span className="block text-[10px] uppercase not-italic tracking-[0.22em] sm:inline sm:text-[11px]">
              Presented by Dr. Vikram Ambalal Sarabhai House — Blue House
            </span>
          </p>
        </div>
      </div>
      <nav
        aria-label="Primary"
        className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 sm:px-8"
      >
        <a
          href="#top"
          className="min-w-0 whitespace-nowrap font-display text-sm tracking-tight text-ink sm:text-lg"
        >
          Bapu <span className="italic text-ink-soft">Speaks</span>
        </a>
        <ul className="flex shrink-0 items-center gap-3 sm:gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative whitespace-nowrap text-[9.5px] uppercase tracking-[0.1em] text-ink-soft transition-colors hover:text-ink after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-saffron after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100 sm:text-[11px] sm:tracking-[0.2em]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}