import Image from "next/image";
import Link from "next/link";
import { BODY, MID, SMALL, TITLE } from "../editorial/type";
import { BrandCards } from "./BrandCards";
import { CountUp } from "./CountUp";
import { LAUNCH_STORY } from "./launch";
import { RevealBlock, RevealFade, RevealLines, RevealRule } from "./Reveal";

const GRID = "grid grid-cols-4 gap-x-6 max-lg:grid-cols-1";

/** A photo that breaks the story up, after the opening. */
const BREAKS: Record<number, { src: string; alt: string; position?: string }> = {
  0: {
    src: "/images/about/finishes.webp",
    alt: "A Niseko Ice Bath shown half in Canadian red cedar and half in black",
    position: "52% 50%",
  },
};

/** A wide photo that wipes open as it comes into view and zooms gently on hover, as elsewhere on the page. */
function Photo({ src, alt, position }: { src: string; alt: string; position?: string }) {
  return (
    <RevealBlock className="group relative aspect-[21/9] overflow-hidden bg-ink-raised max-lg:aspect-[4/3]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        style={position ? { objectPosition: position } : undefined}
        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    </RevealBlock>
  );
}

/**
 * Every supporting paragraph uses the page's one body style (BODY), so all body copy is the same size.
 *
 * Launch: "A New Beginning for ODIN Ice Baths", on the page itself (no panel), read in steps. The title and
 * the opening line across the full width, then three chapters (heading on the left, copy across the rest of
 * the width, one with a pull quote and one with two figures), broken up by wide photos, then the
 * welcome and the buttons. Lines rise in, copy fades up and hairlines draw
 * across as they scroll into view. Then the three brands as flip cards.
 */
export function LaunchStory() {
  const s = LAUNCH_STORY;
  return (
    <>
      <div className="flex flex-col gap-16 max-lg:gap-10">
        {/* Opening, across the full width. */}
        <div className="flex flex-col gap-8 max-lg:gap-5">
          <RevealLines as="h2" className={MID} lines={[s.title.join(" ")]} />
          <RevealFade as="p" i={2} className={BODY}>
            {s.lede}
          </RevealFade>
          <RevealLines className={TITLE} lines={[s.statement]} delay={4} />
        </div>

        {/* Chapters */}
        {s.chapters.map((c, n) => (
          <div key={c.title} className="flex flex-col gap-8 max-lg:gap-5">
            {/* A photo opens the chapter where there is one; otherwise a hairline. */}
            {BREAKS[n] ? <Photo {...BREAKS[n]} /> : <RevealRule />}
            <div className={`${GRID} gap-y-5`}>
              <div className="lg:pr-6">
                <RevealLines as="h3" className={SMALL} lines={[c.title]} />
              </div>
              <div className="col-span-3 flex flex-col gap-5 max-lg:col-span-1">
                {/* Figures: large numbers, side by side. */}
                {c.figures && (
                  <div className="mb-4 grid grid-cols-2 gap-6 max-sm:grid-cols-1 max-sm:gap-6 max-lg:mb-2">
                    {c.figures.map((f, i) => (
                      <RevealFade key={f.figure} i={i} className="flex flex-col gap-3">
                        <span className="font-display text-[clamp(44px,5.2vw,80px)] font-medium leading-none tracking-[-0.02em] text-odin-cream">
                          <CountUp value={f.figure} />
                        </span>
                        {/* A quiet caption: smaller than the body copy and a shade darker, so the number leads. */}
                        <span className="font-sans text-[15px] font-light leading-[1.45] text-muted-on-dark/65 max-lg:text-[14px]">{f.text}</span>
                      </RevealFade>
                    ))}
                  </div>
                )}
                {c.blocks.map((b, i) =>
                  typeof b === "string" ? (
                    <RevealFade key={b.slice(0, 24)} as="p" i={i + 1} className={BODY}>
                      {b}
                    </RevealFade>
                  ) : (
                    <RevealFade key={b.quote} as="blockquote" i={i + 1} className="my-3 border-l-2 border-odin-cream py-1 pl-6">
                      <p className="text-h4 text-odin-cream">{b.quote}</p>
                    </RevealFade>
                  ),
                )}
              </div>
            </div>
            {/* Three short points across the full width, each under a hairline, then the closing statement. */}
            {c.pillars && (
              <ul className="mt-6 grid grid-cols-3 gap-6 max-lg:mt-2 max-lg:grid-cols-1 max-lg:gap-5">
                {c.pillars.map((p, i) => (
                  <RevealFade as="li" key={p.slice(0, 24)} i={i} className={`${BODY} border-t border-olive-grey-line pt-6 max-lg:pt-4`}>
                    {p}
                  </RevealFade>
                ))}
              </ul>
            )}
            {c.statement && (
              <RevealFade
                as="p"
                i={1}
                // The body font (not the display face), larger and a step heavier than the copy around it.
                className="mt-6 font-sans text-[clamp(20px,1.9vw,27px)] font-medium leading-[1.45] text-odin-cream max-lg:mt-2"
              >
                {c.statement}
              </RevealFade>
            )}
          </div>
        ))}

        {/* Welcome and the next steps: set further apart from the chapters above, and from its hairline. */}
        <div className="mt-8 flex flex-col gap-8 max-lg:mt-4 max-lg:gap-6">
          <RevealRule />
          <div className="flex flex-col gap-3 pt-6 max-lg:pt-3">
            <RevealLines as="p" className={TITLE} lines={[s.close.title]} />
            <RevealFade as="p" i={2} className={BODY}>
              {s.close.line}
            </RevealFade>
          </div>
          <RevealFade i={3} className="flex flex-wrap gap-3">
            {s.ctas.map((c, i) => (
              <Link
                key={c.href}
                href={c.href}
                className={`text-label-md inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-odin-cream max-sm:w-full max-sm:justify-center ${
                  i === 0 ? "bg-odin-cream text-odin-grey" : "border border-odin-cream/40 text-odin-cream"
                }`}
              >
                {c.label}
              </Link>
            ))}
          </RevealFade>
        </div>
      </div>
      <BrandCards />
    </>
  );
}
