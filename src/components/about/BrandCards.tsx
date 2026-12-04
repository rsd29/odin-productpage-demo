"use client";

import { useEffect, useId, useRef, useState } from "react";
import { BRANDS } from "./launch";

type Brand = (typeof BRANDS)[number];

/** The logo in cream: the file is a mask, so the page sets its colour. */
function Logo({ src, ratio, className = "" }: { src: string; ratio: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`block bg-odin-cream ${className}`}
      style={{ aspectRatio: ratio, mask: `url("${src}") center / contain no-repeat`, WebkitMask: `url("${src}") center / contain no-repeat` }}
    />
  );
}

/** The desktop layout with a mouse: cards open on hover. Anywhere else they open as they scroll past, or on a tap. */
const hoverMode = () => window.matchMedia("(min-width: 64rem) and (hover: hover) and (pointer: fine)").matches;

const EASE = "duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/**
 * A brand card that opens in place rather than flipping. At rest, the logo sits large in the middle with the
 * name and a line about it at the bottom. Opened, the logo glides up into the top-left corner and shrinks to a
 * header, the caption fades away, and the overview rises in underneath (the plus turns to a cross).
 *
 * On desktop with a mouse it opens on hover and closes when the mouse leaves. Elsewhere (phones and tablets,
 * touch or not) it opens by
 * itself as it scrolls through the middle of the screen and closes again as it moves on; a tap opens or
 * closes it at any time. From the keyboard, Enter does. The overview is always in the page, so screen
 * readers get it without opening.
 */
function BrandCard({ b }: { b: Brand }) {
  const [open, setOpen] = useState(false);
  /** The last pointer to press the card: a mouse click on an open (hovered) card shouldn't close it. */
  const pointer = useRef<string>("");
  const overview = useId();
  const card = useRef<HTMLLIElement>(null);

  // Phones and tablets: open while the card crosses the middle of the screen.
  useEffect(() => {
    const el = card.current;
    if (!el || hoverMode()) return;
    const io = new IntersectionObserver(([e]) => setOpen(e.isIntersecting), { rootMargin: "-45% 0px -45% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li ref={card} data-open={open || undefined} className="group aspect-[4/5] max-lg:aspect-[16/9] max-md:aspect-[4/5.4]">
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${b.name}: ${b.since}`}
        aria-describedby={overview}
        onPointerDown={(e) => (pointer.current = e.pointerType)}
        onPointerEnter={(e) => e.pointerType === "mouse" && hoverMode() && setOpen(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && hoverMode() && setOpen(false)}
        onClick={() => {
          if (pointer.current === "mouse" && hoverMode()) setOpen(true);
          else setOpen((o) => !o);
          pointer.current = "";
        }}
        className={`relative block size-full cursor-pointer overflow-hidden rounded-[8px] border border-olive-grey-line bg-ink-raised text-left transition-colors ${EASE} group-data-open:border-odin-cream/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-odin-cream`}
      >
        {/* The logo: large and centred, then small in the top-left corner as the card's header. */}
        {b.logo && (
          <span
            className={`absolute left-1/2 top-[44%] w-[62%] max-w-[260px] -translate-x-1/2 -translate-y-1/2 transition-[left,top,width,max-width,translate] ${EASE} group-data-open:left-8 group-data-open:top-8 group-data-open:w-[40%] group-data-open:max-w-[150px] group-data-open:translate-x-0 group-data-open:translate-y-0 max-lg:group-data-open:left-6 max-lg:group-data-open:top-6`}
          >
            <Logo src={b.logo.src} ratio={b.logo.ratio} className="w-full" />
          </span>
        )}

        {/* At rest: the name, the line about it, and a plus that says there's more. */}
        <span className="absolute inset-x-8 bottom-8 flex items-end justify-between gap-4 max-lg:inset-x-6 max-lg:bottom-6">
          <span className={`flex flex-col gap-1 transition-opacity duration-300 motion-reduce:transition-none group-data-open:opacity-0`}>
            <span className="text-label-sm uppercase text-odin-cream">{b.name}</span>
            <span className="text-body text-muted-on-dark">{b.since}</span>
          </span>
          <span
            aria-hidden
            className={`flex size-10 shrink-0 items-center justify-center rounded-full border border-odin-cream/50 text-odin-cream transition-transform ${EASE} group-data-open:rotate-45`}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <path d="M7 2v10M2 7h10" />
            </svg>
          </span>
        </span>

        {/* Opened: the overview under the logo header; the facts sit at the bottom, clear of the cross. */}
        <span id={overview} className="absolute inset-x-8 bottom-8 top-[104px] flex flex-col gap-6 overflow-hidden max-lg:inset-x-6 max-lg:bottom-6 max-lg:top-[88px] max-lg:gap-4">
          <span
            className={`text-body translate-y-3 text-odin-cream opacity-0 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none group-data-open:translate-y-0 group-data-open:opacity-100 group-data-open:delay-200 group-data-open:duration-500`}
          >
            {b.lead}
          </span>
          <span
            className={`mt-auto flex translate-y-3 flex-col gap-2 border-t border-olive-grey-line pr-14 pt-5 opacity-0 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none group-data-open:translate-y-0 group-data-open:opacity-100 group-data-open:delay-300 group-data-open:duration-500 max-lg:pt-4`}
          >
            {b.facts.map((f) => (
              <span key={f} className="text-body flex gap-2 text-muted-on-dark">
                <svg aria-hidden width="12" height="12" viewBox="0 0 16 16" fill="none" className="mt-[6px] shrink-0 text-odin-cream">
                  <path d="m3.5 8.25 3 3 6-6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {f}
              </span>
            ))}
          </span>
        </span>
      </button>
    </li>
  );
}

/** The three brands behind the new ODIN: three across on desktop, one per row below. */
export function BrandCards() {
  return (
    <ul aria-label="The brands behind ODIN" className="grid grid-cols-3 gap-4 max-lg:grid-cols-1 max-lg:gap-3">
      {BRANDS.map((b) => (
        <BrandCard key={b.name} b={b} />
      ))}
    </ul>
  );
}
