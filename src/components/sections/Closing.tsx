import { Reveal } from "@/components/Reveal";

export function Closing() {
  return (
    <footer className="border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="font-display text-[2.6rem] leading-[0.95] tracking-tight text-ink sm:text-6xl md:text-7xl">
            Truth is <span className="italic text-ink-soft">timeless.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-ink-soft">
            Learn something. Share something. Make something better.
          </p>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mx-auto mt-14 max-w-3xl border border-saffron/40 bg-saffron/10 px-6 py-10">
            <p className="eyebrow">Created by</p>
            <p className="mt-4 font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
              Dr. Vikram Ambalal Sarabhai House
            </p>
            <p className="mt-2 text-sm uppercase tracking-[0.28em] text-saffron">
              Blue House Team
            </p>
            <p className="mt-5 font-display text-xl italic text-ink-soft sm:text-2xl">
              Bloom the knowledge with blue
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-[minmax(0,1fr)_auto] items-end gap-4 border-t border-border pt-6 text-left">
            <div className="min-w-0">
              <p className="font-display text-lg text-ink">Bapu Speaks</p>
              <p className="mt-1 text-xs text-ink-soft">
                An interactive school learning experience
              </p>
            </div>
            <p className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-ink-soft">
              Notice Board Edition
            </p>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-left text-[11px] leading-relaxed text-ink-soft">
            Historical dates and events on this page follow standard published
            accounts. Reflections are clearly marked as interpretation, and quotations
            of uncertain origin are noted as such.
          </p>
        </Reveal>
      </div>
    </footer>
  );
}