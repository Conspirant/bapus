import { AudioPlayer } from "@/components/AudioPlayer";
import { Reveal } from "@/components/Reveal";
import { todaysMessage } from "@/data/site-content";

export function TodaysMessage() {
  return (
    <section id="today" className="scroll-mt-20 border-t border-border bg-paper-deep/50 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">Today&rsquo;s Message</p>
            <blockquote className="mt-8">
              <p className="font-display text-3xl leading-[1.15] tracking-tight text-ink sm:text-4xl md:text-[2.9rem]">
                &ldquo;{todaysMessage.quote}&rdquo;
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 border-l-2 border-saffron/60 pl-5">
              <p className="eyebrow">On attribution</p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
                {todaysMessage.attributionNote}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-ink">
              {todaysMessage.reflection}
            </p>
            <p className="mt-6 text-xs leading-relaxed text-ink-soft">
              The recording is read aloud by a member of the school. No audio of
              Gandhi&rsquo;s voice is used or imitated here.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="lg:pt-14">
          <AudioPlayer />
        </Reveal>
      </div>
    </section>
  );
}