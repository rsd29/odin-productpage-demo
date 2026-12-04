"use client";

import Lenis from "lenis";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { FramedImage, type Frame } from "../ui/FramedImage";
import { preloadImages } from "../ui/preload";
import { useBuyBar } from "./BuyBarContext";
import { SIZES, SIZE_ORDER, type Finish, type SizeId } from "./data";
import { useProduct } from "./ProductContext";
import { STICKY_BAR } from "./StickyBar";

const RED_CEDAR = Array.from(
  { length: 15 },
  (_, i) => `/products/niseko/${i + 1}.webp`,
);
const BLACK = Array.from({ length: 4 }, (_, i) => `/products/niseko/black-${i + 1}.webp`);
/** Keep the shared detail and information images when switching to the black finish. */
const GALLERY: Record<Finish, string[]> = {
  "Red Cedar": RED_CEDAR,
  Black: [...BLACK, ...RED_CEDAR.slice(3, 9)],
};
/** Main image width (712 column − 88 thumbs − 12 gap). */
const MAIN = 612;
/** Per-image framing (by path → focus/zoom); unlisted images are centred square photos shown whole. */
const FRAME: GalleryFrames = {
  [RED_CEDAR[0]]: { x: 0.49, y: 0.52, zoom: 1.1 },
  [RED_CEDAR[10]]: { ratio: 1.5, x: 0.45 },
};

/** Pinned below the compact header (45) + gap. */
const TOP = 45 + 24;
const BOTTOM_GAP = 24;
/** Room to leave above the floating bottom buy bar when it's showing. */
const BOTTOM_WITH_BAR = STICKY_BAR.bottom + STICKY_BAR.height + 16;

const Chevron = ({ up }: { up?: boolean }) => (
  <svg
    aria-hidden="true"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    className={up ? "rotate-180" : ""}
  >
    <path
      d="m3.5 5.25 3.5 3.5 3.5-3.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export type GalleryFrames = Record<string, Frame & { ratio?: number }>;

/** Black sets per size: the black photos are per-size cut-outs, so each size's page leads with its own. */
const BLACK_BY_SIZE = Object.fromEntries(
  SIZE_ORDER.map((id) => {
    const own = SIZES[id].black.image;
    return [id, { ...GALLERY, Black: [own, ...GALLERY.Black.filter((src) => src !== own)] }];
  }),
) as Record<SizeId, Record<Finish, string[]>>;

/** The Niseko's gallery: one photo set per finish, switched by the finish selector. */
export function NisekoGallery() {
  const { finish, size } = useProduct();
  return <Gallery sets={BLACK_BY_SIZE[size]} current={finish} frames={FRAME} />;
}

/**
 * Product gallery. `sets` holds one photo list per variant (e.g. finish); `current` picks the one shown.
 * Changing `current` restarts from the first photo, crossfading from the one on screen.
 */
export function Gallery({ sets, current, frames = {} }: { sets: Record<string, string[]>; current: string; frames?: GalleryFrames }) {
  const [active, setActive] = useState(0);
  // Keep the last loaded photo underneath while the requested photo loads and fades in.
  const [prev, setPrev] = useState<string | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [edges, setEdges] = useState({ start: false, end: true, v: true });
  const rail = useRef<HTMLDivElement>(null);
  const railInner = useRef<HTMLDivElement>(null);
  /** Smooth (lerped) wheel scrolling for the vertical rail, matching the page's Lenis feel. */
  const railLenis = useRef<Lenis | null>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const { stickyBarVisible } = useBuyBar();
  const images = sets[current];
  const src = images[active];
  const ready = loadedSrc === src;
  // A new set starts from its first photo, crossfading from the photo on screen.
  const [shownSet, setShownSet] = useState(current);
  if (shownSet !== current) {
    setShownSet(current);
    const outgoing = sets[shownSet][active];
    if (loadedSrc === outgoing) setPrev(outgoing);
    setLoadedSrc(null);
    setActive(0);
  }

  // Start the other variants' lead photos immediately (they're what a switch shows first), ahead of the
  // longer background queue: the current set first, then the rest.
  useEffect(() => {
    const keys = [current, ...Object.keys(sets).filter((k) => k !== current)];
    for (const k of keys.slice(1)) preloadImages(sets[k].slice(0, 4), "720px", { eager: true });
    for (const k of keys) {
      preloadImages(sets[k], "720px");
      preloadImages(sets[k], "88px");
    }
  }, [sets, current]);
  const top = TOP;
  const bottom = stickyBarVisible ? BOTTOM_WITH_BAR : BOTTOM_GAP;

  const select = (i: number) => {
    const next = (i + images.length) % images.length;
    if (next === active) return;
    if (ready) setPrev(src);
    setLoadedSrc(null);
    setActive(next);
  };

  /** The rail is vertical beside the image on wide screens and horizontal underneath it on narrower ones. */
  const vertical = () => {
    const inner = railInner.current;
    return !!inner && getComputedStyle(inner).flexDirection === "column";
  };

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const v =
      !!railInner.current &&
      getComputedStyle(railInner.current).flexDirection === "column";
    const pos = v ? el.scrollTop : el.scrollLeft;
    const max = v
      ? el.scrollHeight - el.clientHeight
      : el.scrollWidth - el.clientWidth;
    setEdges({ start: pos > 2, end: pos < max - 2, v });
  }, []);

  useEffect(() => {
    measure();
    const el = rail.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, current]);

  // Desktop rail: its own Lenis instance, so the wheel glides with the same lerp as the page instead of
  // stepping natively. At either end it overscrolls, handing the wheel back to the page.
  useEffect(() => {
    const wrapper = rail.current;
    const content = railInner.current;
    if (!wrapper || !content) return;
    const wide = window.matchMedia("(min-width: 80rem)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setup = () => {
      railLenis.current?.destroy();
      railLenis.current =
        wide.matches && !reduce.matches
          ? new Lenis({
              wrapper,
              content,
              lerp: 0.1,
              wheelMultiplier: 0.9,
              overscroll: true,
              autoRaf: true,
            })
          : null;
    };
    setup();
    wide.addEventListener("change", setup);
    return () => {
      wide.removeEventListener("change", setup);
      railLenis.current?.destroy();
      railLenis.current = null;
    };
  }, []);

  // Keep the selected thumbnail in view inside the rail (without scrolling the page).
  useEffect(() => {
    const el = rail.current;
    const t = thumbs.current[active];
    if (!el || !t) return;
    const v = vertical();
    const start = v ? t.offsetTop : t.offsetLeft;
    const size = v ? t.offsetHeight : t.offsetWidth;
    const view = v ? el.clientHeight : el.clientWidth;
    const pos = v ? el.scrollTop : el.scrollLeft;
    const pad = 24;
    let to: number | null = null;
    if (start - pad < pos) to = start - pad;
    else if (start + size + pad > pos + view) to = start + size + pad - view;
    if (to === null) return;
    if (v && railLenis.current) railLenis.current.scrollTo(to);
    else el.scrollTo({ [v ? "top" : "left"]: to, behavior: "smooth" });
  }, [active]);

  /** Page the rail by roughly three thumbnails. */
  const page = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const v = vertical();
    const step = (v ? el.clientHeight : el.clientWidth) * 0.75;
    const l = railLenis.current;
    if (v && l) l.scrollTo(l.targetScroll + dir * step);
    else el.scrollBy({ [v ? "top" : "left"]: dir * step, behavior: "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const back = e.key === "ArrowUp" || e.key === "ArrowLeft";
    const fwd = e.key === "ArrowDown" || e.key === "ArrowRight";
    if (!back && !fwd) return;
    e.preventDefault();
    const next = (active + (fwd ? 1 : -1) + images.length) % images.length;
    select(next);
    thumbs.current[next]?.focus({ preventScroll: true });
  };

  // Fades at the rail's ends show there's more to scroll to.
  const fade = (dir: "bottom" | "right") =>
    `linear-gradient(to ${dir}, ${edges.start ? "transparent, #000 48px" : "#000, #000"}, ${
      edges.end ? "#000 calc(100% - 48px), transparent" : "#000"
    })`;

  return (
    // Pinned beside the buy box until the hero section ends.
    <div
      // Phones: not pinned; full-width image with the thumbnails in a row underneath.
      className="sticky flex w-[712px] shrink-0 gap-3 self-start transition-[top] duration-300 max-xl:w-auto max-xl:min-w-0 max-xl:flex-1 max-xl:flex-col-reverse max-lg:static max-lg:w-full max-lg:self-stretch"
      style={{ top }}
    >
      {/* Thumbnail carousel: every image, scrollable (wheel, swipe, buttons or arrow keys) and selectable. */}
      <div className="group/rail relative w-[88px] shrink-0 max-xl:w-full">
        <div
          ref={rail}
          role="listbox"
          aria-label="Product images"
          aria-orientation={edges.v ? "vertical" : "horizontal"}
          onScroll={measure}
          onKeyDown={onKeyDown}
          // Desktop: smooth Lenis scrolling (no snapping, which made the wheel jerky). Narrower: a native
          // horizontal swipe row that snaps to each thumbnail.
          className="absolute inset-0 overflow-y-auto [scrollbar-width:none] max-xl:static max-xl:snap-x max-xl:snap-mandatory max-xl:overflow-x-auto max-xl:overflow-y-hidden max-lg:-mx-5 max-lg:scroll-px-5"
          style={{
            maskImage: `var(--rail-mask)`,
            WebkitMaskImage: `var(--rail-mask)`,
            ["--rail-mask" as string]: fade(edges.v ? "bottom" : "right"),
          }}
        >
          <div
            ref={railInner}
            className="flex flex-col gap-[10px] max-xl:w-max max-xl:flex-row max-xl:gap-2 max-lg:px-5"
          >
            {images.map((src, i) => {
              const on = active === i;
              return (
                <button
                  key={src}
                  ref={(el) => {
                    thumbs.current[i] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={on}
                  aria-label={`Image ${i + 1} of ${images.length}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  className="relative size-[88px] shrink-0 cursor-pointer snap-start overflow-hidden rounded-[6px] bg-warm-off-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-odin-grey max-xl:size-[72px] max-lg:size-[64px]"
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="88px"
                    className={`object-cover transition-opacity duration-300 ease-out ${on ? "opacity-100" : "opacity-70 hover:opacity-100"}`}
                  />
                  <span
                    aria-hidden
                    className={`absolute inset-0 rounded-[6px] border-2 transition-colors duration-300 ${on ? "border-odin-grey" : "border-transparent"}`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Up / down buttons on the vertical rail, shown when there's more in that direction. */}
        {(["up", "down"] as const).map((d) => {
          const show = d === "up" ? edges.start : edges.end;
          return (
            <button
              key={d}
              type="button"
              tabIndex={-1}
              aria-hidden
              onClick={() => page(d === "up" ? -1 : 1)}
              className={`absolute left-1/2 z-10 flex size-7 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full bg-odin-cream/90 text-odin-grey shadow-[0_2px_8px_rgba(0,0,0,0.12)] backdrop-blur-[6px] transition-opacity duration-200 max-xl:hidden ${
                d === "up" ? "top-1" : "bottom-1"
              } ${show ? "opacity-0 group-hover/rail:opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <Chevron up={d === "up"} />
            </button>
          );
        })}
      </div>

      <div
        className="relative min-w-0 flex-1 overflow-hidden rounded-[8px] bg-warm-off-white transition-[height] duration-300 max-xl:aspect-square max-xl:h-auto! max-xl:w-full max-xl:flex-none"
        // Square, like the photos, so nothing is cropped off the sides; shrinks only if the viewport can't fit it while pinned.
        style={{ height: `min(${MAIN}px, calc(var(--dvh) * 100 - ${top + bottom}px))` }}
      >
        {/* Crossfade: the outgoing image stays underneath until the incoming one has loaded and faded in. */}
        {prev !== null && (
          <div key={`prev-${prev}`} aria-hidden="true" className="absolute inset-0 bg-warm-off-white">
            <FramedImage src={prev} alt="" sizes="720px" {...frames[prev]} />
          </div>
        )}
        <div
          key={src}
          className={`absolute inset-0 bg-warm-off-white ${ready ? "animate-gallery-in motion-reduce:animate-none" : "opacity-0"}`}
          onAnimationEnd={() => setPrev(null)}
        >
          <FramedImage
            src={src}
            alt={`Niseko Ice Bath, image ${active + 1} of ${images.length}`}
            priority={active === 0}
            sizes="720px"
            onLoad={() => {
              setLoadedSrc(src);
              // No fade with reduced motion, so drop the outgoing layer straight away.
              if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                setPrev(null);
            }}
            {...frames[src]}
          />
        </div>
      </div>
    </div>
  );
}
