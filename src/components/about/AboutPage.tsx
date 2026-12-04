import Image from "next/image";
import type { ReactNode } from "react";
import { CountUp } from "./CountUp";
import { RevealBlock, RevealLines } from "./Reveal";
import { LAUNCH_FOUNDER } from "./launch";
import { LaunchStory } from "./LaunchStory";
import { GetInTouch, OwnershipFaqs } from "./OwnershipSections";
import { VersionSwitch, type AboutVersion } from "./VersionSwitch";
import { BIG, BODY, BODY_UP, LABEL, MID, NOTE, SMALL } from "@/components/editorial/type";
import { CampaignBar } from "@/components/product/CampaignBar";
import { Header } from "@/components/product/Header";
import { FOUNDER_VIDEO, FounderStory } from "@/components/product/FounderStory";
import { Container } from "@/components/ui/Container";


// Layout: editorial, on near-black, across the full page width (the site's 80px gutters) on a 4-column
// grid. Each section opens with a hairline and a small label, makes one statement in large title-case
// Neue Montreal (weight and spacing as the homepage headings), then supports it in Manrope body copy. Content follows masseusehealth.co/pages/about-us.

const GRID = "grid grid-cols-4 gap-x-6 max-lg:grid-cols-1";

/**
 * A section: a hairline, then its content with room to breathe. `label` isn't shown; it names the section
 * for screen readers.
 */
function Section({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <section aria-label={label} className={`py-[var(--section-y,4rem)] max-lg:py-[var(--section-y-sm,2.5rem)] ${className}`}>
      <Container className="flex flex-col gap-12 max-lg:gap-8">
        <div aria-hidden className="h-px bg-olive-grey-line" />
        {children}
      </Container>
    </section>
  );
}

/** A photo that reveals on scroll and zooms gently on hover. `className` sets its shape and grid span. */
function Photo({ src, alt, sizes, position, className = "" }: { src: string; alt: string; sizes: string; position?: string; className?: string }) {
  return (
    <RevealBlock className={`group relative overflow-hidden bg-ink-raised ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        style={position ? { objectPosition: position } : undefined}
        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    </RevealBlock>
  );
}

const PROOF = [
  { figure: "30,000+", title: "Australians", body: "already use our products to look after their health at home." },
  { figure: "17 yrs", title: "In wellness", body: "of learning what lasts, what breaks and what’s actually worth your money." },
  { figure: "100%", title: "Australian owned", body: "Family-owned and based in Melbourne, with no offshore holding company." },
];

const VALUES = [
  { title: "Purpose-Driven Design", body: "Every product is designed to fit real homes and real routines, so it gets used every day, not just admired." },
  { title: "Excellence, Without Compromise", body: "Certified Canadian red cedar, marine-grade 316 steel and proper engineering, so it performs and keeps performing." },
  { title: "Empowered Wellness", body: "We give you the tools and the know-how to take charge of your health, your mindset and your recovery." },
  { title: "Trust Through Transparency", body: "Clear specs, honest advice and straight answers about our products, our process and our promises." },
  { title: "People at the Centre", body: "From our customers to our own team, everything we do is about helping people live healthier, better lives." },
];

const ATHLETES = [
  {
    name: "Tom Stewart",
    role: "AFL · Geelong Cats",
    body: "For the Geelong vice-captain, recovery is how he stays consistent at the elite level, game after game.",
    image: "/images/about/athlete-tom-stewart.webp",
    alt: "Tom Stewart sitting in a home sauna",
  },
  {
    name: "Josh Battle",
    role: "AFL · Hawthorn Hawks",
    body: "Ice baths are part of his home routine: first thing to switch on, and after training to recover.",
    image: "/images/about/athlete-josh-battle.webp",
    alt: "Josh Battle in a cedar ice bath at home",
  },
  {
    name: "Blake Acres",
    role: "AFL · Carlton Blues",
    body: "Blake treats recovery as a competitive edge, with a professional-grade setup at home that he uses every day.",
    image: "/images/about/athlete-blake-acres.webp",
    alt: "Blake Acres beside his home ice bath and sauna",
  },
  {
    name: "Jacqui Bell",
    role: "Ultra-endurance athlete",
    body: "At 23, the youngest person to finish one of the world’s toughest ultra-endurance challenges. Recovery underpins all of it.",
    image: "/images/about/athlete-jacqui-bell.webp",
    alt: "Jacqui Bell coming up from the cold in an ice bath",
  },
];

/**
 * The About Us page, in two versions: "launch" (the new ownership story, Michael's note and the three brands)
 * and "post-launch" (the brand story). Everything else is shared. The dev switch moves between them.
 */
export function AboutPage({ version }: { version: AboutVersion }) {
  const launch = version === "launch";
  return (
    <>
      <CampaignBar />
      <Header overlay />
      <main
        // Launch: a little more room between sections (64px → 88px; 40px → 52px on phones).
        className={`${BODY_UP} ${launch ? "[--section-y:5.5rem] [--section-y-sm:3.25rem]" : ""} bg-ink text-odin-cream`}
      >
      <div data-header-theme="dark">
        {/* Hero: a full screen, sliding up under the transparent header. */}
        <section className="relative isolate -mt-[75px] flex h-[calc(var(--svh)*100)] max-h-[980px] min-h-[680px] flex-col pb-20 pt-[150px] max-lg:-mt-[60px] max-lg:min-h-[620px] max-lg:pb-12 max-lg:pt-[110px]">
          {/* Hero photo, darkened toward the bottom (where the type sits) and a little at the top (header). */}
          <Image
            src="/images/about/hero-courtyard.webp"
            alt="A black ODIN ice bath in a courtyard, with someone relaxing in it as another person walks past"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-[50%_55%]"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/50 via-45% to-ink/40" />
          <Container className="mt-auto flex flex-col gap-14 pt-20 max-lg:gap-8">
            {/* The ODIN tagline, as on the homepage hero. */}
            <RevealLines as="h1" className={BIG} lines={["Forged In Fire.", "An Icon Reborn."]} />
            <div className={`${GRID} gap-y-6`}>
              <RevealBlock className="col-span-3 max-lg:col-span-1">
                <p className={BODY}>
                  <span className="font-medium text-odin-cream">Built on experience, not hype.</span> ODIN is a 100%
                  Australian-owned recovery brand. We bring professional-grade saunas and ice baths into
                  everyday homes, for athletes, busy professionals and anyone who takes their health seriously.
                </p>
              </RevealBlock>
              <a href="#founder" className={`${NOTE} col-start-4 self-end justify-self-end text-odin-cream max-lg:col-start-1 max-lg:justify-self-start`}>
                <span className="u-line">Read our story ↓</span>
              </a>
            </div>
          </Container>
        </section>

        {launch ? (
          <Section label="A new beginning">
            <LaunchStory />
          </Section>
        ) : (
          <>
        {/* Who we are */}
        <Section label="Who we are">
          <div className="flex flex-col gap-6 max-lg:gap-4">
            <RevealLines
              as="h2"
              className={MID}
              lines={["The Australian Brand Redefining At-Home Recovery."]}
            />
            <RevealBlock className="flex flex-col gap-4">
              <p className={BODY}>
                We make premium infrared saunas, ice baths and the gear that keeps them running, designed for real homes
                and real routines.
              </p>
              <p className={BODY}>
                We’re backed by 17 years in Australian wellness and more than 30,000 customers. So we know what lasts, what
                works, and what actually makes a difference to how you feel.
              </p>
            </RevealBlock>
          </div>
          <Photo
            src="/images/about/finishes.webp"
            alt="A Niseko Ice Bath shown half in Canadian red cedar and half in black"
            sizes="100vw"
            position="52% 50%"
            className="aspect-[21/9] max-lg:aspect-[4/3]"
          />
        </Section>
          </>
        )}
      </div>

      {/* Founder's story: the same section as the homepage (light, so the header switches to dark type). */}
      {launch ? <FounderStory content={LAUNCH_FOUNDER} video={FOUNDER_VIDEO} /> : <FounderStory video={FOUNDER_VIDEO} />}

      <div data-header-theme="dark">
        {/* Launch: the new ownership FAQs and help for previous customers. */}
        {launch && <OwnershipFaqs />}

        {/* Legacy */}
        <Section label="Our legacy">
          <div className="flex flex-col gap-6 max-lg:gap-4">
            <RevealLines as="h2" className={MID} lines={["The Legacy Behind the Name."]} />
            <RevealBlock className="flex flex-col gap-4">
              <p className={BODY}>
                ODIN is the next chapter of a story that’s been running for nearly two decades. Our parent brand, Masseuse
                Massage Chairs, is one of Australia’s most trusted names in at-home wellness.
              </p>
              <p className={BODY}>
                That history shapes the materials we choose, the service we offer and the standards we hold ourselves to.
                We’re an established Australian family business, not a startup chasing a trend.
              </p>
            </RevealBlock>
          </div>
          <RevealBlock className="relative aspect-[21/9] overflow-hidden bg-ink-raised max-lg:aspect-[4/3]">
            <Image
              src="/images/about/legacy.webp"
              alt="A cedar Niseko Ice Bath on a courtyard terrace at dusk"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </RevealBlock>
          <ul className="grid grid-cols-3 gap-6 max-lg:grid-cols-1 max-lg:gap-10">
            {PROOF.map((p) => (
              <li key={p.figure} className="flex flex-col gap-4 border-t border-olive-grey-line pt-6">
                <RevealLines className={BIG} lines={[<CountUp key={p.figure} value={p.figure} />]} />
                <div className="flex flex-col gap-2">
                  <p className={`${LABEL} text-odin-cream`}>{p.title}</p>
                  <p className={BODY}>{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* Values */}
        <Section label="Our values">
          <RevealLines as="h2" className={MID} lines={["What Guides Every Product, Every Customer, Every Day."]} />
          <Photo
            src="/images/about/craft-detail.webp"
            alt="Close-up of Canadian red cedar staves and the stainless steel band with the ODIN emblem"
            sizes="100vw"
            className="aspect-[21/9] max-lg:aspect-[4/3]"
          />
          <ul className="flex flex-col border-b border-olive-grey-line">
            {VALUES.map((v) => (
              <li key={v.title} className="flex flex-col gap-2 border-t border-olive-grey-line py-6 max-lg:py-5">
                <RevealLines as="h3" className={SMALL} lines={[v.title]} />
                <RevealBlock>
                  <p className={BODY}>{v.body}</p>
                </RevealBlock>
              </li>
            ))}
          </ul>
        </Section>

        {/* Who we've helped */}
        <Section label="Who we’ve helped">
          <div className="flex flex-col gap-6 max-lg:gap-4">
            <RevealLines
              as="h2"
              className={MID}
              lines={["Built to Perform Under Real Pressure."]}
            />
            <RevealBlock>
              <p className={BODY}>
                From AFL players to record-breaking ultra-endurance athletes, and thousands of Australians building a
                daily ritual at home.
              </p>
            </RevealBlock>
          </div>
          <Photo
            src="/images/about/gym.webp"
            alt="An ODIN ice bath in a performance gym, between the training rigs"
            sizes="100vw"
            position="50% 62%"
            className="aspect-[21/9] max-lg:aspect-[4/3]"
          />
          <ul className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-lg:gap-x-4 max-lg:gap-y-10 max-sm:grid-cols-1">
            {ATHLETES.map((a) => (
              <li key={a.name} className="flex flex-col gap-5">
                <RevealBlock className="group relative aspect-[4/5] overflow-hidden bg-ink-raised">
                  <Image
                    src={a.image}
                    alt={a.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </RevealBlock>
                <div className="flex flex-col gap-2">
                  <h3 className={SMALL}>{a.name}</h3>
                  <p className={`${LABEL} text-muted-on-dark`}>{a.role}</p>
                  <p className={`${BODY} pt-1`}>{a.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* Launch: how to get in touch, last. */}
        {launch && <GetInTouch />}
      </div>
      </main>
      <VersionSwitch current={version} />
    </>
  );
}
