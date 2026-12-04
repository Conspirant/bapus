import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { discoverItems, type DiscoverItem } from "@/data/site-content";

function Panel({ item, onClose }: { item: DiscoverItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-surface/50 backdrop-blur-[2px]"
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-border bg-card px-6 py-8 sm:px-10 sm:py-12"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close panel"
          className="absolute right-5 top-5 text-ink-soft transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron"
        >
          <X className="size-5" strokeWidth={1.5} />
        </button>

        <p className="eyebrow">
          {item.index} — {item.subtitle}
        </p>
        <h3 className="mt-4 font-display text-3xl tracking-tight text-ink sm:text-4xl">
          {item.title}
        </h3>
        <div className="mt-6 space-y-4">
          {item.body.map((p) => (
            <p key={p.slice(0, 24)} className="text-[0.95rem] leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </div>
        <dl className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-3">
          {item.facts.map((f) => (
            <div key={f.k} className="bg-card px-4 py-4">
              <dt className="eyebrow">{f.k}</dt>
              <dd className="mt-1 text-sm text-ink">{f.v}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </motion.div>
  );
}

export function Discover() {
  const [open, setOpen] = useState<DiscoverItem | null>(null);

  return (
    <section id="his-story" className="scroll-mt-20 border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Discover Gandhi"
          title="Four chapters, briefly told."
          lead="Open any chapter for a short, sourced summary — dates and events only, with interpretation kept separate."
        />

        <div className="mt-14 border-t border-border">
          {discoverItems.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.06}>
              <button
                type="button"
                onClick={() => setOpen(item)}
                className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 border-b border-border py-7 text-left transition-colors duration-300 hover:bg-paper-deep/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-saffron sm:gap-10 sm:py-9"
              >
                <span className="font-mono text-xs text-ink-soft sm:pl-2">{item.index}</span>
                <span className="min-w-0">
                  <span className="block font-display text-2xl tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-ink-soft">
                    {item.subtitle}
                  </span>
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-ink-soft transition-all duration-300 group-hover:rotate-90 group-hover:border-ink group-hover:text-ink sm:mr-2">
                  <Plus className="size-4" strokeWidth={1.25} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open ? <Panel item={open} onClose={() => setOpen(null)} /> : null}
      </AnimatePresence>
    </section>
  );
}