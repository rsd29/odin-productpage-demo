"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

/**
 * Arms a block for its entrance once it's on the page, then plays it when it scrolls into view. Without JS,
 * or with reduced motion, the block simply shows: it's only hidden after this runs (`data-armed`), so the
 * page is complete at rest. Styles live in globals.css under "About page".
 */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.setAttribute("data-armed", "");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.setAttribute("data-in", "");
        io.disconnect();
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Each line rises into view from behind a mask, one after another. */
export function RevealLines({
  as: Tag = "p",
  lines,
  className = "",
  delay = 0,
}: {
  as?: ElementType;
  lines: ReactNode[];
  className?: string;
  /** Extra stagger steps before the first line (one step = 70ms). */
  delay?: number;
}) {
  const ref = useReveal<HTMLElement>();
  return (
    <Tag ref={ref} className={`reveal-lines ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className="reveal-line">
          <span style={{ "--i": i + delay } as CSSProperties}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

/** A block (a photo, a list) that wipes open from the bottom as it comes into view. */
export function RevealBlock({ className = "", children }: { className?: string; children: ReactNode }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal-block ${className}`}>
      {children}
    </div>
  );
}

/** Fades up a little as it comes into view. `i` staggers it after its neighbours (one step = 80ms). */
export function RevealFade({
  as: Tag = "div",
  i = 0,
  className = "",
  children,
}: {
  as?: ElementType;
  i?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useReveal<HTMLElement>();
  return (
    <Tag ref={ref} className={`reveal-fade ${className}`} style={{ "--i": i } as CSSProperties}>
      {children}
    </Tag>
  );
}

/** A hairline that draws from left to right as it comes into view. */
export function RevealRule({ className = "" }: { className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={ref} aria-hidden className={`reveal-rule h-px bg-olive-grey-line ${className}`} />;
}
