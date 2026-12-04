"use client";

import { useRef, useState, type PointerEvent } from "react";
import { FramedImage } from "../ui/FramedImage";

const BUTTON =
  "flex size-11 cursor-pointer items-center justify-center rounded-full bg-[#141413]/70 text-white backdrop-blur transition-colors hover:bg-[#141413]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const PlayIcon = () => (
  <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
    <path d="M3.5 1.9v10.2a.6.6 0 0 0 .9.5l8.3-5.1a.6.6 0 0 0 0-1L4.4 1.4a.6.6 0 0 0-.9.5Z" />
  </svg>
);
const PauseIcon = () => (
  <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
    <rect x="3" y="2" width="3" height="10" rx="0.8" />
    <rect x="8" y="2" width="3" height="10" rx="0.8" />
  </svg>
);
const SoundIcon = ({ muted }: { muted: boolean }) => (
  <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 6v4h2.6L8.5 13V3L5.1 6H2.5Z" fill="currentColor" />
    {muted ? <path d="m11 6 3.5 4M14.5 6 11 10" /> : <path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.6a6 6 0 0 1 0 8.8" />}
  </svg>
);

/**
 * Michael's portrait. With a `video`, hovering the portrait plays it over the photo (muted, as browsers only
 * allow muted video to start on its own), and moving away pauses it. Once it has started, play/pause and
 * sound buttons sit in the corner. Before that, a play button starts it on touch screens and from the
 * keyboard. A pause chosen with the button sticks until play is pressed. At the end, the photo returns.
 * Reduced motion: no playing on hover, only the buttons.
 *
 * `tall`: on desktop the frame takes the full height of the story beside it (cropped around Michael), so the
 * two sides start and end level.
 */
export function FounderPortrait({ video, tall = false }: { video?: string; tall?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  /** Paused with the button: hovering doesn't restart it. */
  const held = useRef(false);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    v.play().catch(() => setPlaying(false));
  };

  const enter = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || held.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    play();
  };
  const leave = (e: PointerEvent) => {
    if (e.pointerType === "mouse") ref.current?.pause();
  };

  const toggle = () => {
    if (playing) {
      held.current = true;
      ref.current?.pause();
    } else {
      held.current = false;
      play();
    }
  };

  const sound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <div
      onPointerEnter={video ? enter : undefined}
      onPointerLeave={video ? leave : undefined}
      className={`relative w-[520px] shrink-0 overflow-hidden rounded-[8px] bg-olive-grey max-xl:w-[40%] max-lg:h-[440px] max-lg:w-full ${
        tall ? "lg:self-stretch" : "h-[620px] lg:sticky lg:top-28"
      }`}
    >
      {/* The right-hand part of the photo, centred on Michael. */}
      <FramedImage
        src="/figma/founder/michael-clark.webp"
        alt="Michael Clark, founder of ODIN"
        sizes="(min-width: 1024px) 520px, 100vw"
        ratio={1488 / 1600}
        x={0.47}
        y={0.45}
      />
      {video && (
        <>
          <video
            ref={ref}
            src={video}
            muted
            playsInline
            preload="metadata"
            aria-label="Video: a message from Michael Clark"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              held.current = false;
              setStarted(false);
              setPlaying(false);
              if (ref.current) ref.current.currentTime = 0;
            }}
            className={`absolute inset-0 size-full object-cover object-[47%_45%] transition-opacity duration-500 motion-reduce:transition-none ${started ? "opacity-100" : "opacity-0"}`}
          />
          <div className="absolute bottom-4 left-4 flex gap-2">
            <button type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"} className={BUTTON}>
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>
            {started && (
              <button type="button" onClick={sound} aria-label={muted ? "Turn sound on" : "Turn sound off"} aria-pressed={!muted} className={BUTTON}>
                <SoundIcon muted={muted} />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
