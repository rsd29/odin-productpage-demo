"use client";

import Image from "next/image";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { ScrollDots } from "../ui/ScrollDots";
import { Container } from "../ui/Container";
import { FramedImage, type Frame } from "../ui/FramedImage";

/** Body copy as paragraphs of plain text and `{ b: "…" }` key points, which are set heavier and brighter. */
export type Seg = string | { b: string };

// Copy: masseusehealth.co/products/niseko-ice-bath ("Why Choose the Niseko Ice Bath" slides), split into
// short paragraphs so each tile reads hook → detail → payoff.
export type ScienceTile = {
  tag: string;
  title: string;
  body: Seg[][];
  img: string;
  /** Photo width ÷ height (default: the Niseko portraits, 1080 ÷ 1920). */
  ratio?: number;
  /** Crop for this photo (default: the shared FRAME below). */
  frame?: Frame;
};

const TILES: ScienceTile[] = [
  {
    tag: "Advanced filtration",
    title: "Niseko’s ozone filtration keeps water crystal-clear",
    body: [
      [{ b: "Push limits, not maintenance." }],
      [
        "Niseko’s ",
        { b: "ozone filtration system" },
        " keeps your water ",
        { b: "purified, sanitised, and self-cleaning" },
        ", for powerful, hassle-free recovery every time.",
      ],
    ],
    img: "/products/niseko/why-1.webp",
  },
  {
    tag: "Powerful performance",
    title: "1HP chiller delivers 3–35°C ice bath control",
    body: [
      ["Immerse yourself in the performance-enhancing cold of the ", { b: "1HP chiller" }, "."],
      [
        "Accelerate recovery in an ",
        { b: "icy 3–5°C" },
        ", or ",
        { b: "heat up to 35°C" },
        " to boost circulation and prime your body for performance.",
      ],
    ],
    img: "/products/niseko/why-2.webp",
  },
  {
    tag: "Rugged durability",
    title: "Built to last: red cedar ice bath construction",
    body: [
      [
        "Niseko’s ",
        { b: "certified Canadian red cedar" },
        " body handles tough conditions, while the ",
        { b: "triple-insulated cover" },
        " locks in temperature, indoors or out.",
      ],
      [{ b: "So you recover hard, all-year-round." }],
    ],
    img: "/products/niseko/why-3.webp",
  },
];

/** Minimum text-panel height on wide screens; all panels in a row grow together if the copy needs more. */
const PANEL = 240;
/**
 * One crop for all three portrait photos, pinned to the top edge: wide desktop tiles crop the photos top
 * and bottom, and the top is where the model's head is (and the tub rims line up). The bottom that gets
 * cropped sits under the text panel anyway.
 */
const FRAME: Frame = { x: 0.5, y: 0 };

/** Dark "Why choose" tiles. Defaults to the Niseko Ice Bath; other products pass their own heading and tiles. */
export function TheScience({
  heading = (
    <>
      Why Choose the <span className="max-lg:block">Niseko Ice Bath</span>
    </>
  ),
  intro = "Push harder. Recover faster. Build resilience where others break. Niseko delivers cold-driven recovery for athletes and high-performers who demand more.",
  tiles = TILES,
}: {
  heading?: ReactNode;
  intro?: string;
  tiles?: ScienceTile[];
}) {
  const row = useRef<HTMLDivElement>(null);
  return (
    <section
      data-header-theme="dark"
      className="relative isolate overflow-hidden bg-black py-14 max-lg:py-10"
    >
      <Container className="flex flex-col gap-10 max-lg:gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="text-h2 text-white">{heading}</h2>
          <p className="text-body max-w-[720px] text-muted-on-dark">{intro}</p>
        </div>
        {/*
          Phones: a swipeable row of tiles that bleeds to the screen edge. Horizontal only: overflow-y is
          hidden (overflow-x: auto would otherwise make it auto too), and the vertical padding, cancelled by
          negative margin, leaves room for the glow to fade out before the row's edge clips it.
        */}
        {/*
          Wide screens: a grid whose second row is every tile's text panel (shared through subgrid), so the
          panels are all as tall as the longest copy, at least PANEL. Their tops line up and nothing is clipped,
          whether the row holds three tiles or four.
        */}
        <div ref={row} className="flex gap-2 xl:grid xl:h-[580px] xl:auto-cols-fr xl:grid-flow-col xl:grid-rows-[1fr_minmax(var(--panel),auto)] xl:gap-y-0 max-lg:-mx-5 max-lg:-my-10 max-lg:snap-x max-lg:snap-mandatory max-lg:scroll-px-5 max-lg:overflow-x-auto max-lg:overflow-y-hidden max-lg:overscroll-x-contain max-lg:px-5 max-lg:py-10 max-lg:[scrollbar-width:none]" style={{ "--panel": `${PANEL}px` } as CSSProperties}>
          {tiles.map((t) => (
            <div key={t.tag} className="relative min-w-0 flex-1 xl:row-span-2 xl:grid xl:grid-rows-subgrid max-lg:w-[300px] max-lg:flex-none max-lg:snap-start">
              {/*
                Ambient glow, like YouTube's ambient mode: a heavily blurred, dimmed copy of the
                photo behind the tile, bleeding its colours softly into the surrounding black.
                Phones: kept to the tile's box so it adds no scrollable overflow (the blur still spills past it).
              */}
              <div aria-hidden className="pointer-events-none absolute -inset-10 -z-10 max-lg:inset-0">
                <div className="relative size-full opacity-[0.28] blur-[60px] saturate-[1.6]">
                  <Image src={t.img} alt="" fill sizes="120px" className="object-cover" />
                </div>
              </div>
              <article className="relative flex h-[580px] w-full flex-col justify-end overflow-hidden rounded-[8px] bg-black xl:row-span-2 xl:grid xl:h-auto xl:grid-rows-subgrid max-lg:h-[490px]">
                {/* The photo fills the whole tile; the text panel sits over its lower part as frosted glass */}
                <FramedImage src={t.img} alt="" sizes="480px" ratio={t.ratio ?? 1080 / 1920} {...(t.frame ?? FRAME)} />
                <div className="relative flex flex-col gap-3 border-t border-white/10 bg-[rgb(20_20_20/0.45)] p-6 text-white backdrop-blur-[16px] backdrop-saturate-[1.2] xl:row-start-2 max-lg:p-5">
                  <div className="flex flex-col gap-[6px]">
                    <h3 className="text-h3">{t.tag}</h3>
                    <p className="text-h5 text-balance text-white/75">{t.title}</p>
                  </div>
                  <div className="text-body flex flex-col gap-2 text-white/75">
                    {t.body.map((para, i) => (
                      <p key={i}>
                        {para.map((seg, j) =>
                          typeof seg === "string" ? (
                            seg
                          ) : (
                            <strong key={j} className="font-medium text-white">
                              {seg.b}
                            </strong>
                          ),
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
        <ScrollDots scroller={row} count={tiles.length} tone="dark" className="lg:hidden" />
      </Container>
    </section>
  );
}
