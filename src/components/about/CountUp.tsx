"use client";

import { useLayoutEffect, useRef } from "react";

/** Splits "30,000+", "4.9 / 5", "17 yrs" or "100%" into what comes before the first number, the number, and the rest. */
const PARTS = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/;

const DURATION = 1600;
/** Fast at first, settling gently onto the final number. */
const ease = (t: number) => 1 - Math.pow(1 - t, 4);

/**
 * A figure whose first number counts up from zero the first time it scrolls into view (the rest, like "+",
 * " yrs" or " / 5", stays as written). The page renders the final figure, so it reads right without JS, with
 * reduced motion, and to screen readers. A hidden copy of the final figure holds the width, so nothing shifts
 * as the digits change.
 */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  // Before paint, so a figure already on screen never flashes its final value first.
  useLayoutEffect(() => {
    const el = ref.current;
    const m = value.match(PARTS);
    if (!el || !m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, before, num, after] = m;
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = num.split(".")[1]?.length ?? 0;
    const format = (n: number) =>
      before +
      n.toLocaleString("en-AU", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: num.includes(",") }) +
      after;

    el.textContent = format(0);
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          el.textContent = t < 1 ? format(target * ease(t)) : value;
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <span className={`inline-grid tabular-nums ${className}`}>
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {value}
      </span>
      <span ref={ref} aria-hidden className="col-start-1 row-start-1">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
