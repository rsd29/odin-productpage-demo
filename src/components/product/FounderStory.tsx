import Image from "next/image";
import Link from "next/link";
import { Container } from "../ui/Container";
import { FounderPortrait } from "./FounderPortrait";
import { Signature } from "./Signature";

/**
 * Michael's video, played over his portrait on hover (home and About Us). PLACEHOLDER: a slow push-in on his
 * portrait, labelled as such, until the real video arrives. Swap the file at this path (or the path).
 */
export const FOUNDER_VIDEO = "/videos/michael-clark-placeholder.webm";

/** A paragraph, or a line set as a pull quote in its place. */
export type FounderBlock = string | { quote: string };

export type FounderContent = {
  title: string;
  /** A line under the title. */
  lead?: string;
  blocks: FounderBlock[];
  name: string;
  /** Under his name, in small capitals. */
  roles: string[];
  /** A link after the sign-off. */
  cta?: { label: string; href: string };
  /**
   * For a long story: the block where it closes. The story up to there sits beside the portrait, which on
   * desktop runs the same height (top level with the title, bottom with the last line); the close (the pull
   * quote, the last lines and the sign-off) follows underneath, across the width, as the finish.
   */
  finale?: number;
};

/** The founder story on the homepage, product pages and post-launch About Us. */
const FOUNDER: FounderContent = {
  title: "In His Own Words, From the Founder of Odin",
  blocks: [
    "In 2020, lockdown shut the gyms. Michael had been training four days a week. Suddenly he was in a two-bedroom apartment with a young family, so every morning he packed the car and trained down at Port Phillip Bay.",
    "He set himself one rule: get in the ocean every day. For about a year and a half, through two Melbourne winters, he spent at least five minutes in the water. His head was calmer, he had more energy, and he recovered faster.",
    { quote: "“Your nervous system is primed to move calmly through any stresses of the day.”" },
    "Back in the gym, he built a routine around hot and cold. Five and a half minutes in the ice, ten to twenty in the sauna with slow breathing, then back into the ice. The problem was the gear: ice baths that were never quite cold, and never quite clean.",
    "A few months later, in a friend’s ice bath, he felt his body panic, then used slow breathing to bring it back. That reset is what he wants everyone to have, properly built and at home. It’s why ODIN exists.",
  ],
  name: "Michael Clark",
  roles: ["Founder, ODIN"],
};

/** A paragraph, or the pull quote. */
function Paragraph({ b, className }: { b: FounderBlock; className?: string }) {
  return typeof b === "string" ? (
    <p className={className}>{b}</p>
  ) : (
    <blockquote className={`border-l-2 border-odin-grey py-1 pl-6 ${className ?? ""}`}>
      <p className="text-h4 text-odin-grey">{b.quote}</p>
    </blockquote>
  );
}

/** His signature, name and roles, then the link if there is one. */
function SignOff({ content }: { content: FounderContent }) {
  return (
    <>
      {/* Signature sits closer to the last paragraph than the paragraphs do to each other. */}
      <div className="-mt-3 flex flex-col items-start gap-3 self-start">
        <Signature />
        <div className="flex flex-col items-start gap-[2px]">
          <p className="text-h4 text-odin-grey">{content.name}</p>
          {content.roles.map((r) => (
            <p key={r} className="text-label-sm uppercase text-muted">
              {r}
            </p>
          ))}
        </div>
      </div>
      {content.cta && (
        <Link
          href={content.cta.href}
          className="text-label-md group inline-flex items-center gap-2 self-start text-odin-grey underline decoration-1 underline-offset-4 hover:opacity-70"
        >
          {content.cta.label}
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      )}
    </>
  );
}

/**
 * Michael's story beside his portrait. Pages can pass their own words (the launch About Us passes his note as
 * the new owner) and his video, which plays over the portrait on hover.
 */
export function FounderStory({ content = FOUNDER, video }: { content?: FounderContent; video?: string }) {
  const split = content.finale !== undefined && content.finale < content.blocks.length;
  const story = split ? content.blocks.slice(0, content.finale) : content.blocks;
  const close = split ? content.blocks.slice(content.finale) : [];
  const quotes = close.filter((b) => typeof b !== "string");
  const lines = close.filter((b) => typeof b === "string");
  return (
    <section id="founder" className="relative isolate scroll-mt-16 overflow-hidden bg-warm-off-white py-[var(--section-y,4rem)] max-lg:py-[var(--section-y-sm,2.5rem)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[4%] top-1/2 max-lg:hidden w-[min(48vw,700px)] -translate-y-1/2 rotate-12 opacity-[0.045] [mask-image:linear-gradient(to_left,transparent,black_30%)]"
      >
        <Image
          src="/brand/odin-emblem.svg"
          alt=""
          width={442}
          height={477}
          sizes="(min-width: 1460px) 700px, 48vw"
          className="h-auto w-full"
        />
      </div>
      {/* Desktop: portrait on the right, level with the title (staying in view beside a long story, or, with a
          `finale`, as tall as the story beside it). Phones: title, story, then portrait. */}
      <Container className="relative z-10">
        <div className="flex flex-row-reverse items-start gap-16 max-xl:gap-10 max-lg:flex-col-reverse max-lg:gap-8">
          <FounderPortrait video={video} tall={split} />
          <div className="flex min-w-0 flex-1 flex-col gap-10 max-lg:gap-6">
            <div className="flex flex-col gap-4 max-lg:gap-3">
              <h2 className="text-h2 text-odin-grey">{content.title}</h2>
              {content.lead && <p className="text-body text-muted">{content.lead}</p>}
            </div>
            <div className="text-body relative isolate flex flex-col gap-7 text-olive-grey">
              {/* Phones: the emblem sits centred behind the story copy (the desktop one above is hidden). */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[90%] -translate-x-1/2 -translate-y-1/2 rotate-12 opacity-[0.045] lg:hidden"
              >
                <Image src="/brand/odin-emblem.svg" alt="" width={442} height={477} sizes="90vw" className="h-auto w-full" />
              </div>
              {story.map((b) => (
                <Paragraph key={typeof b === "string" ? b.slice(0, 32) : b.quote.slice(0, 32)} b={b} />
              ))}
              {!split && <SignOff content={content} />}
            </div>
          </div>
        </div>
        {/* The finish: under a hairline, the pull quotes large on the left; the last lines and the sign-off on
            the right. */}
        {split && (
          <div className="mt-16 grid grid-cols-2 gap-16 border-t border-line pt-12 max-xl:gap-10 max-lg:mt-10 max-lg:grid-cols-1 max-lg:gap-8 max-lg:pt-8">
            <div className="flex flex-col gap-8 max-lg:gap-6">
              {quotes.map((q) => (
                <blockquote key={q.quote.slice(0, 32)} className="text-h3 text-odin-grey">
                  {q.quote}
                </blockquote>
              ))}
            </div>
            <div className="text-body flex flex-col gap-7 text-olive-grey">
              {lines.map((b) => (
                <Paragraph key={b.slice(0, 32)} b={b} />
              ))}
              <SignOff content={content} />
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
