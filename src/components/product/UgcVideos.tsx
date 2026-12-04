"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "../ui/Container";
import { SWIPE_ROW } from "../ui/SwipeRow";

type Video = {
  name: string;
  role: string;
  /** Self-hosted, web-optimised MP4 (fast-start H.264, ≤ 720p) in /public/videos. No file = poster only (no play controls). */
  src?: string;
  /** Still shown before playback (and the whole tile when there's no video yet). */
  poster: string;
  /** Focus point for the poster crop, e.g. "48% 50%". */
  focus?: string;
};

const V = "/videos";
const VIDEOS: Video[] = [
  { name: "Dana White", role: "UFC CEO", src: `${V}/dana-white.mp4`, poster: `${V}/posters/dana-white.jpg` },
  { name: "Chris Hemsworth", role: "Hollywood Legend", src: `${V}/chris-hemsworth.mp4`, poster: `${V}/posters/chris-hemsworth.jpg` },
  // Video to come (Drive: 1TWzNTbzq4s0109mRU49JKdC9ampw7jRA); the photo stands in until then.
  { name: "Lewis Hamilton", role: "7-time F1 world champion", poster: `${V}/posters/lewis-hamilton.jpg`, focus: "48% 50%" },
  { name: "Kamaru Usman", role: "UFC welterweight champion", src: `${V}/kamaru-usman.mp4`, poster: `${V}/posters/kamaru-usman.jpg` },
  { name: "Patrick Cripps", role: "2x AFL Brownlow Medallist", src: `${V}/patrick-cripps.mp4`, poster: `${V}/posters/patrick-cripps.jpg` },
  // No poster image yet: the #t fragment makes the browser load and show an early frame as the still.
  { name: "Mark Wahlberg", role: "Hollywood Icon", src: `${V}/mark-wahlberg.mp4#t=0.1`, poster: "" },
];

function PlayIcon() {
  return <Image src="/figma/ugc/play.svg" alt="" width={16} height={16} />;
}
function PauseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
      <rect x="3.5" y="2.5" width="3" height="11" rx="1" fill="white" />
      <rect x="9.5" y="2.5" width="3" height="11" rx="1" fill="white" />
    </svg>
  );
}
function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M2.5 6h2.5l3.5-3v10L5 10H2.5z" fill="white" />
      {muted ? (
        <path d="M11 6l3.5 4m0-4L11 10" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
      ) : (
        <path d="M11 5.5a3.5 3.5 0 010 5M12.75 3.75a6 6 0 010 8.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
      )}
    </svg>
  );
}


/** How long a story without a video yet (its photo only) holds before the reel moves on. */
const HOLD_MS = 5000;

type Status = "idle" | "playing" | "paused";

/**
 * One story in the reel. The reel decides which story is current and whether it plays; the card follows:
 * it plays or pauses its video, rewinds when it stops being current, and reports its progress each frame
 * (for its own bar and the reel's indicator). A story with only a photo holds for a few seconds instead.
 */
function StoryCard({
  video: v,
  status,
  muted,
  onTap,
  onMute,
  onEnded,
  onBlocked,
  onProgress,
}: {
  video: Video;
  status: Status;
  muted: boolean;
  onTap: () => void;
  onMute: () => void;
  onEnded: () => void;
  /** The browser refused to play with sound: the reel mutes and this card tries again. */
  onBlocked: () => void;
  onProgress: (fraction: number) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [loading, setLoading] = useState(false);
  /** Time already held on a photo-only story, so a pause resumes where it stopped. */
  const held = useRef(0);
  // The latest callbacks, for the frame loop and media events (the effects below don't rerun for them).
  const cb = useRef({ onEnded, onBlocked, onProgress });
  useEffect(() => {
    cb.current = { onEnded, onBlocked, onProgress };
  });

  const report = (f: number) => {
    if (bar.current) bar.current.style.transform = `scaleX(${f})`;
    cb.current.onProgress(f);
  };

  useEffect(() => {
    const el = ref.current;
    if (el) el.muted = muted;
  }, [muted]);

  // Play, pause or rewind as the reel says, and drive the progress per frame while playing.
  useEffect(() => {
    const el = ref.current;
    if (status === "idle") {
      held.current = 0;
      if (el) {
        el.pause();
        if (el.currentTime) el.currentTime = 0;
      }
      if (bar.current) bar.current.style.transform = "scaleX(0)";
      return;
    }
    if (status === "paused") {
      el?.pause();
      return;
    }
    let raf = 0;
    if (!el) {
      // Photo only: hold, then move on.
      const start = performance.now() - held.current;
      const tick = (now: number) => {
        held.current = now - start;
        report(Math.min(1, held.current / HOLD_MS));
        if (held.current >= HOLD_MS) {
          held.current = 0;
          cb.current.onEnded();
          return;
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }
    el.play().catch((err: DOMException) => {
      // Not allowed with sound (no tap on the page yet): go muted and try again.
      if (err.name === "NotAllowedError" && !el.muted) cb.current.onBlocked();
    });
    const tick = () => {
      if (el.duration) report(el.currentTime / el.duration);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // `muted` is here so a blocked start retries once the reel has muted it.
  }, [status, muted]);

  const playing = status === "playing";
  const current = status !== "idle";
  const label = !current
    ? `Play ${v.name}'s story`
    : playing && muted
      ? `Turn on sound for ${v.name}'s story`
      : playing
        ? `Pause ${v.name}'s story`
        : `Play ${v.name}'s story`;

  return (
    <div className="flex w-full flex-col">
      <div
        className={`group relative h-[432px] w-full overflow-hidden rounded-[8px] max-lg:h-[400px] ${
          v.src ? "bg-[#2b2a2a]" : "bg-[linear-gradient(119.38deg,#47453e_8.33%,#2b2a2a_91.67%)]"
        }`}
      >
        {v.src ? (
          <video
            ref={ref}
            src={v.src}
            poster={v.poster || undefined}
            muted
            playsInline
            preload={current ? "auto" : "metadata"}
            onWaiting={() => setLoading(true)}
            onPlaying={() => setLoading(false)}
            onEnded={() => cb.current.onEnded()}
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          v.poster && (
            <Image src={v.poster} alt="" fill sizes="(min-width: 1024px) 280px, 240px" className="object-cover" style={{ objectPosition: v.focus }} />
          )
        )}
        {/* Soft shade at the bottom so the controls read over any frame; lifts while playing. */}
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent transition-opacity duration-500 ${
            playing ? "opacity-0" : "opacity-100"
          }`}
        />
        {/* The whole tile is the control: play this story; on the playing one, sound on, then pause. */}
        <button
          type="button"
          onClick={onTap}
          aria-label={label}
          className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-odin-cream"
        >
          <span
            className={`absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/[0.22] backdrop-blur-[6px] transition-[opacity,scale] duration-300 ${
              playing ? "opacity-0 group-hover:opacity-100" : "pl-[2px] opacity-100 group-hover:scale-105"
            }`}
          >
            {playing ? muted ? <SoundIcon muted /> : <PauseIcon /> : <PlayIcon />}
          </span>
          {loading && playing && (
            <span className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          )}
        </button>
        {current && (
          <>
            {v.src && (
              <button
                type="button"
                onClick={onMute}
                aria-label={muted ? "Turn sound on" : "Turn sound off"}
                aria-pressed={!muted}
                className="absolute right-[12px] top-[12px] flex size-9 cursor-pointer items-center justify-center rounded-full bg-[rgba(31,31,31,0.55)] backdrop-blur-[6px] animate-fade-in"
              >
                <SoundIcon muted={muted} />
              </button>
            )}
            <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/20">
              <span ref={bar} className="block h-full origin-left scale-x-0 bg-odin-cream" />
            </span>
          </>
        )}
      </div>
      <Caption v={v} />
    </div>
  );
}

function Caption({ v }: { v: Video }) {
  return (
    <div className="flex min-h-[73px] flex-col gap-1 pt-5">
      <p className="text-h4 text-odin-cream">{v.name}</p>
      <p className="font-sans text-[16px] font-light leading-[1.45] text-muted-on-dark max-lg:text-[14px]">{v.role}</p>
    </div>
  );
}

/** Desktop: snap scrolling without a visible scrollbar (phones get the same from SWIPE_ROW). */
const DESKTOP_ROW = "lg:snap-x lg:snap-mandatory lg:overflow-x-auto lg:overflow-y-hidden lg:overscroll-x-contain lg:[scrollbar-width:none]";

function Chevron({ dir }: { dir: -1 | 1 }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className={dir < 0 ? "rotate-180" : ""}>
      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** How much of a card shows inside the row (0–1). */
function shown(row: HTMLElement, card: HTMLElement) {
  const r = row.getBoundingClientRect();
  const c = card.getBoundingClientRect();
  return Math.max(0, Math.min(r.right, c.right) - Math.max(r.left, c.left)) / c.width;
}

/**
 * The stories as a reel. Once the section is in view, the first story plays (muted: browsers only start video
 * on their own without sound); when it ends, the row slides right to the next and plays that, round to the
 * first again after the last. Tapping the playing story turns its sound on (then pauses it); tapping another,
 * a dot or an arrow moves the reel there; swiping on to another card does too. The reel pauses when scrolled
 * away and carries on when back. With reduced motion nothing starts on its own.
 *
 * `product` names what the stories are about in the intro line (the Niseko on its page, Glow+ on the
 * homepage). `background` swaps the section colour, e.g. where the grey footer follows straight after.
 * `heading` replaces "Recovery, In Their Words" (the collection pages use their own).
 */
export function UgcVideos({
  product = "the Niseko",
  background = "bg-odin-grey",
  heading,
}: {
  product?: string;
  background?: string;
  heading?: string;
}) {
  const section = useRef<HTMLElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const [current, setCurrent] = useState(0);
  /** The reel has begun: on view, or on a tap with reduced motion. */
  const [started, setStarted] = useState(false);
  const [held, setHeld] = useState(false); // paused by the visitor
  const [inView, setInView] = useState(false);
  const [muted, setMuted] = useState(true);
  /** A scroll the reel made itself, so settling there isn't read as the visitor swiping. */
  const auto = useRef(false);
  const n = VIDEOS.length;

  // Start once the section is in view; pause while it's scrolled away.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStarted(true);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /** Slide the row so card `i` sits at its start (as far as the row goes). */
  const slideTo = (i: number) => {
    const el = row.current;
    const card = el?.children[i] as HTMLElement | undefined;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !card || !first) return;
    const left = Math.min(card.offsetLeft - first.offsetLeft, el.scrollWidth - el.clientWidth);
    if (Math.abs(left - el.scrollLeft) < 2) return;
    auto.current = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  };

  /** Make story `i` current and play it (from the start). */
  const go = (i: number) => {
    const next = (i + n) % n;
    fills.current.forEach((f) => f && (f.style.transform = "scaleX(0)"));
    setCurrent(next);
    setStarted(true);
    setHeld(false);
    slideTo(next);
  };

  const tap = (i: number) => {
    if (i !== current || !started) {
      // A tap is a gesture, so the chosen story can play with sound.
      setMuted(false);
      go(i);
    } else if (held) setHeld(false);
    else if (muted) setMuted(false);
    else setHeld(true);
  };

  // When a swipe or scroll settles with the current story mostly out of view, the reel moves to the first
  // story that's in view.
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    let timer = 0;
    const settle = () => {
      if (auto.current) {
        auto.current = false;
        return;
      }
      const cards = Array.from(el.children) as HTMLElement[];
      setCurrent((cur) => {
        if (shown(el, cards[cur]) >= 0.6) return cur;
        const first = cards.findIndex((c) => shown(el, c) >= 0.6);
        if (first < 0 || first === cur) return cur;
        fills.current.forEach((f) => f && (f.style.transform = "scaleX(0)"));
        return first;
      });
    };
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 140);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  const statusFor = (i: number): Status => (i !== current || !started ? "idle" : held || !inView ? "paused" : "playing");

  const arrow = "flex size-11 cursor-pointer items-center justify-center rounded-full border border-odin-cream/30 text-odin-cream transition-[background-color,opacity] hover:bg-odin-cream/10";

  return (
    <section ref={section} data-header-theme="dark" className={`${background} py-16 max-lg:py-10`}>
      <Container className="flex flex-col gap-12 max-lg:gap-8">
        <div className="flex items-end gap-6 max-lg:flex-col max-lg:items-start max-lg:gap-4">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <h2 className="text-h2 text-odin-cream">
              {heading ?? "Recovery, In Their Words"}
            </h2>
            <p className="text-lede text-muted-on-dark">
              How athletes and everyday recoverers fit {product} into their week.
            </p>
          </div>
          {/* Desktop: the previous or next story. Phones swipe. */}
          <div className="flex shrink-0 gap-3 max-lg:hidden">
            <button type="button" aria-label="Previous story" onClick={() => go(current - 1)} className={arrow}>
              <Chevron dir={-1} />
            </button>
            <button type="button" aria-label="Next story" onClick={() => go(current + 1)} className={arrow}>
              <Chevron dir={1} />
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-6 max-lg:gap-5">
          {/* Desktop shows four and a half cards, so the cut-off one signals there's more. */}
          <ul ref={row} aria-label="Customer stories" className={`flex items-center gap-4 ${SWIPE_ROW} ${DESKTOP_ROW}`}>
            {VIDEOS.map((v, i) => (
              // The focus story at full size; the others a touch smaller around it (scaled from their centres,
              // so it stands wider and taller, centred on the row). The scale sits on an inner layer, not the
              // <li>: the row snaps to the <li>'s edge, which must not move as a card grows, or the row
              // re-snaps (a visible jolt) as the reel moves on.
              <li key={v.name} className="flex w-[calc((100%-4*16px)/4.5)] shrink-0 snap-start max-lg:w-[240px]">
                <div
                  className={`flex w-full transition-[scale,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    i === current ? "scale-100" : "scale-[0.9] opacity-80"
                  }`}
                >
                <StoryCard
                  video={v}
                  status={statusFor(i)}
                  muted={muted}
                  onTap={() => tap(i)}
                  onMute={() => setMuted((m) => !m)}
                  onEnded={() => go(i + 1)}
                  onBlocked={() => setMuted(true)}
                  onProgress={(f) => {
                    const fill = fills.current[i];
                    if (fill) fill.style.transform = `scaleX(${f})`;
                  }}
                />
                </div>
              </li>
            ))}
          </ul>
          {/* The reel's place: one mark per story; the current one stretches and fills as it plays. */}
          <div role="group" aria-label="Choose a story" className="flex items-center justify-center gap-2">
            {VIDEOS.map((v, i) => (
              <button
                key={v.name}
                type="button"
                aria-label={`${v.name}'s story`}
                aria-current={i === current || undefined}
                onClick={() => go(i)}
                className="group/dot flex h-6 cursor-pointer items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-odin-cream"
              >
                <span
                  className={`relative block h-[5px] overflow-hidden rounded-full transition-[width,background-color] duration-300 ease-out motion-reduce:transition-none ${
                    i === current ? "w-8 bg-odin-cream/25" : "w-[5px] bg-odin-cream/25 group-hover/dot:bg-odin-cream/60"
                  }`}
                >
                  <span
                    ref={(el) => {
                      fills.current[i] = el;
                    }}
                    className={`absolute inset-0 origin-left scale-x-0 bg-odin-cream ${i === current ? "" : "hidden"}`}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
