import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { audioConfig } from "@/data/site-content";
import { cn } from "@/lib/utils";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const BAR_COUNT = 40;
const BAR_SEED = Array.from(
  { length: BAR_COUNT },
  (_, i) =>
    Math.round(
      (0.35 + Math.abs(Math.sin(i * 1.7) * 0.45) + Math.abs(Math.cos(i * 0.6) * 0.2)) * 1000,
    ) / 10,
);

function Waveform({ playing, progress }: { playing: boolean; progress: number }) {
  return (
    <div className="flex h-12 items-end gap-[3px]" aria-hidden="true">
      {BAR_SEED.map((h, i) => {
        const passed = i / BAR_COUNT <= progress;
        return (
          <motion.span
            key={i}
            className={cn(
              "w-full min-w-[2px] origin-bottom rounded-[1px]",
              passed ? "bg-surface" : "bg-rule",
            )}
            style={{ height: `${h}%` }}
            animate={
              playing
                ? { scaleY: [1, 0.55 + ((i * 37) % 60) / 100, 1] }
                : { scaleY: 1 }
            }
            transition={
              playing
                ? {
                    duration: 0.9 + ((i * 13) % 7) / 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: (i % 9) * 0.06,
                  }
                : { duration: 0.3 }
            }
          />
        );
      })}
    </div>
  );
}

/**
 * Reusable audio player.
 * Reads its source from `audioConfig` in src/data/site-content.ts.
 * If the file is missing (or not yet added), it degrades to a silent
 * timed playback so the interface stays fully demonstrable.
 */
export function AudioPlayer({ className }: { className?: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [ready, setReady] = useState(false);
  const [silentMode, setSilentMode] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(audioConfig.fallbackDurationSeconds);
  const [volume, setVolume] = useState(0.9);
  const [muted, setMuted] = useState(false);

  // Silent-mode ticker (used only when no real audio file is available).
  useEffect(() => {
    if (!playing || !silentMode) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setCurrent((c) => {
        const next = c + dt;
        if (next >= duration) {
          setPlaying(false);
          return 0;
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playing, silentMode, duration]);

  useEffect(() => {
    const el = audioRef.current;
    if (el) el.volume = muted ? 0 : volume;
  }, [volume, muted]);

  const toggle = useCallback(() => {
    const el = audioRef.current;
    if (!el || silentMode || !ready) {
      setPlaying((p) => !p);
      return;
    }
    if (el.paused) {
      void el.play().then(
        () => setPlaying(true),
        () => {
          setSilentMode(true);
          setPlaying(true);
        },
      );
    } else {
      el.pause();
      setPlaying(false);
    }
  }, [ready, silentMode]);

  // The hero "Listen" button asks the player to start.
  useEffect(() => {
    const handler = () => {
      if (!playing) toggle();
    };
    window.addEventListener("bapu:play", handler);
    return () => window.removeEventListener("bapu:play", handler);
  }, [playing, toggle]);

  const seek = (value: number) => {
    const next = Math.min(Math.max(value, 0), duration);
    setCurrent(next);
    const el = audioRef.current;
    if (el && ready && !silentMode) el.currentTime = next;
  };

  const progress = duration > 0 ? current / duration : 0;

  return (
    <div
      className={cn(
        "border border-border bg-card px-5 py-6 transition-shadow duration-500 sm:px-8 sm:py-8",
        playing ? "shadow-[0_18px_40px_-28px_oklch(0.14_0.04_250/0.45)]" : "",
        className,
      )}
    >
      <audio
        ref={audioRef}
        src={audioConfig.src}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
          setReady(true);
        }}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onEnded={() => {
          setPlaying(false);
          setCurrent(0);
        }}
        onError={() => setSilentMode(true)}
      />

      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 sm:gap-6">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause message" : "Play message"}
          aria-pressed={playing}
          className="group grid size-14 shrink-0 place-items-center rounded-full border border-surface bg-surface text-paper transition-all duration-200 hover:bg-transparent hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron active:scale-95 sm:size-16"
        >
          {playing ? (
            <Pause className="size-5" strokeWidth={1.5} />
          ) : (
            <Play className="size-5 translate-x-[1px]" strokeWidth={1.5} />
          )}
        </button>

        <div className="min-w-0">
          <p className="eyebrow">{audioConfig.title}</p>
          <p className="mt-1 truncate font-display text-lg text-ink">
            {playing ? "Now playing" : "Ready to play"}
          </p>
        </div>
      </div>

      <div className="mt-6 hidden sm:block">
        <Waveform playing={playing} progress={progress} />
      </div>

      <div className="mt-5 flex items-center gap-4">
        <span className="w-10 shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
          {formatTime(current)}
        </span>
        <label className="sr-only" htmlFor="seek">
          Seek
        </label>
        <input
          id="seek"
          type="range"
          min={0}
          max={duration}
          step={0.1}
          value={current}
          onChange={(e) => seek(Number(e.target.value))}
          className="h-1 w-full cursor-pointer appearance-none bg-rule accent-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron"
          style={{
            background: `linear-gradient(to right, var(--ink) ${progress * 100}%, var(--rule) ${progress * 100}%)`,
          }}
        />
        <span className="w-10 shrink-0 text-right font-mono text-xs tabular-nums text-muted-foreground">
          {formatTime(duration)}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute" : "Mute"}
            className="text-ink-soft transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron"
          >
            {muted || volume === 0 ? (
              <VolumeX className="size-4" strokeWidth={1.5} />
            ) : (
              <Volume2 className="size-4" strokeWidth={1.5} />
            )}
          </button>
          <label className="sr-only" htmlFor="volume">
            Volume
          </label>
          <input
            id="volume"
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={muted ? 0 : volume}
            onChange={(e) => {
              setVolume(Number(e.target.value));
              setMuted(false);
            }}
            className="h-1 w-24 cursor-pointer appearance-none bg-rule accent-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          {silentMode ? "Demo mode — no audio file added yet" : audioConfig.credit}
        </p>
      </div>
    </div>
  );
}