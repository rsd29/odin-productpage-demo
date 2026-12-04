"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { Container } from "../ui/Container";
import { FeatureIcon } from "../ui/FeatureIcon";
import { BENEFITS, type SaunaBenefit } from "./content";

/**
 * A benefit card that flips over: a photo with the title on the front, the research on the back.
 * With a mouse it flips on hover (tablet and desktop layouts); on phones, on touch, or from the keyboard, a tap
 * or Enter flips it (and back).
 * The back's text is always in the page, so screen readers get it without flipping.
 *
 * Phones: the cards stack. Each sticks a strip lower than the one before as it scrolls up, so it slides over
 * the last and leaves that card's title showing in the strip at its top (the "peek").
 */
function FlipCard({ b, i }: { b: SaunaBenefit; i: number }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <li
      style={{ "--i": i } as CSSProperties}
      className="group aspect-[4/5] perspective-[1600px] max-md:sticky max-md:top-[calc(var(--stack-top)+var(--i)*var(--peek))] max-md:aspect-[4/3.7] max-md:rounded-[8px] max-md:shadow-[0_-10px_24px_-12px_rgb(20_20_19/0.35)]"
    >
      <button
        type="button"
        aria-pressed={flipped}
        onClick={() => setFlipped((f) => !f)}
        // A mouse that leaves lets the card fall back, even if it was clicked (not in the phone stack, where
        // cards only flip on a tap).
        onPointerLeave={(e) => e.pointerType === "mouse" && window.matchMedia("(min-width: 48rem)").matches && setFlipped(false)}
        className="relative size-full cursor-pointer rounded-[8px] text-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] transform-3d focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-odin-grey motion-reduce:duration-0 aria-pressed:rotate-y-180 md:[@media(hover:hover)]:group-hover:rotate-y-180"
      >
        {/* Front: the photo, with the title over a dark fade. */}
        <span className="absolute inset-0 overflow-hidden rounded-[8px] bg-ink backface-hidden">
          <Image
            src={b.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
            style={b.focus ? { objectPosition: b.focus } : undefined}
          />
          <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_20_19/0.82),rgb(20_20_19/0.15)_55%,transparent)] max-md:hidden" />
          {/* The title: over the photo at the bottom; on phones, in the strip along the top that stays in view
              when the next card stacks over this one. */}
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 max-lg:p-5 max-md:bottom-auto max-md:top-0 max-md:h-[var(--peek)] max-md:items-center max-md:bg-ink max-md:px-5 max-md:py-0">
            <span className="text-h3 text-odin-cream max-md:line-clamp-2 max-md:font-display max-md:text-[17px] max-md:font-medium max-md:leading-[1.2]">{b.title}</span>
            {/* A plus that says "there's more on the back". */}
            <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full border border-odin-cream/50 text-odin-cream max-md:size-8">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <path d="M7 2v10M2 7h10" />
              </svg>
            </span>
          </span>
        </span>

        {/* Back, read top to bottom: the icon, the benefit, what it does for you, then the research
            under a hairline in smaller, quieter type. */}
        <span className="absolute inset-0 flex rotate-y-180 flex-col overflow-y-auto rounded-[8px] bg-white p-8 backface-hidden max-lg:p-6 max-md:pt-0">
          {/* Phones: no icon, so the title sits in the top strip here too. */}
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-warm-off-white text-odin-grey max-md:hidden">
            <FeatureIcon name={b.icon} size={22} />
          </span>
          <span className="text-h3 mt-6 text-odin-grey max-lg:mt-4 max-md:mt-0 max-md:flex max-md:h-[var(--peek)] max-md:shrink-0 max-md:items-center max-md:font-display max-md:text-[17px] max-md:font-medium max-md:leading-[1.2]">{b.title}</span>
          <span className="mb-6 mt-4 font-sans text-[18px] font-light leading-[1.5] text-odin-grey max-lg:mb-5 max-lg:mt-3 max-lg:text-[16px]">{b.lead}</span>
          <span className="mt-auto flex flex-col gap-2 border-t border-line pt-5 max-lg:pt-4">
            <span className="text-label-sm text-muted">The research</span>
            <span className="font-sans text-[14px] font-light leading-[1.55] text-muted">{b.research}</span>
          </span>
        </span>
      </button>
    </li>
  );
}

/**
 * "Infrared Sauna Benefits": six flip cards in a 3 × 2 grid (two across on tablets; on phones, a stack that
 * builds as you scroll). Every product page has it; each passes its own title and cards (the Glow+ copy is
 * the default).
 */
export function GlowBenefits({ heading = "Infrared Sauna Benefits", benefits = BENEFITS }: { heading?: string; benefits?: SaunaBenefit[] }) {
  return (
    <section className="bg-odin-cream py-16 max-lg:py-10">
      <Container className="flex flex-col gap-10 max-lg:gap-6">
        <h2 className="text-h2 text-odin-grey">{heading}</h2>
        {/* Phones: cards stick below the header (--stack-top), each one title strip (--peek) lower. */}
        <ul className="grid grid-cols-3 gap-4 [--peek:56px] [--stack-top:76px] max-lg:grid-cols-2 max-lg:gap-3 max-md:grid-cols-1 max-md:gap-4">
          {benefits.map((b, i) => (
            <FlipCard key={b.title} b={b} i={i} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
