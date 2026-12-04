import { Reveal, SectionHeading } from "@/components/Reveal";
import { timeline } from "@/data/site-content";

export function Timeline() {
  return (
    <section className="border-t border-border bg-paper-deep/50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Timeline" title="A life, in six dates." />

        <div className="relative mt-14 border-l border-border pl-6 sm:border-l-0 sm:pl-0">
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 hidden h-px w-full bg-border sm:block"
          />
          <ol className="grid gap-10 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-6 lg:gap-x-4">
            {timeline.map((t, i) => (
              <li key={t.year} className="relative sm:pt-8">
                <Reveal delay={i * 0.07}>
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1.6rem] top-2 size-2 rounded-full bg-saffron sm:-top-1 sm:left-0"
                  />
                  <p className="font-display text-2xl tracking-tight text-ink sm:text-3xl">
                    {t.year}
                  </p>
                  <p className="mt-2 text-sm font-medium text-ink">{t.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-soft">{t.note}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}