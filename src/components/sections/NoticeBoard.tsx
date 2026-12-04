import { motion } from "framer-motion";
import { SectionHeading } from "@/components/Reveal";
import { notices } from "@/data/site-content";

export function NoticeBoard() {
  return (
    <section id="notice-board" className="scroll-mt-20 border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Notice Board"
          title="What's happening at school?"
          lead="The same notices pinned to the board in the corridor, kept up to date here."
        />

        <ul className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {notices.map((n, i) => (
            <motion.li
              key={n.id}
              initial={{ opacity: 0, y: 22, rotate: n.tilt }}
              whileInView={{ opacity: 1, y: 0, rotate: n.tilt }}
              whileHover={{ rotate: 0, y: -4 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col bg-card px-6 pb-7 pt-10 shadow-[0_14px_30px_-24px_oklch(0.14_0.04_250/0.5)] ring-1 ring-border"
            >
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-3 size-2.5 -translate-x-1/2 rounded-full bg-saffron shadow-[0_2px_4px_oklch(0.14_0.04_250/0.25)]"
              />
              <p className="text-[10px] uppercase tracking-[0.24em] text-khadi-green">{n.label}</p>
              <h3 className="mt-3 font-display text-2xl leading-tight tracking-tight text-ink">
                {n.title}
              </h3>
              <div className="mt-6 border-t border-dashed border-border pt-4">
                <p className="text-sm text-ink">{n.date}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">{n.detail}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}