import Link from "next/link";
import type { ReactNode } from "react";
import { Answer } from "../editorial/TopicBrowser";
import type { Question } from "../editorial/topics";
import { BODY, LABEL, MID, SMALL } from "../editorial/type";
import { CATEGORIES, INTRO, LEAD } from "../faq/ownership";
import { CONTACT_PREVIOUS_CUSTOMER } from "../product/routes";
import { PHONE } from "../support/content";
import { Container } from "../ui/Container";
import { RevealFade, RevealLines, RevealRule } from "./Reveal";

// Launch About Us: the rest of the client's launch copy (the new ownership FAQs), after Michael's note. Same
// words as the /new-ownership page (one source), in this page's style: hairline, a statement, then the
// questions as hairline rows that open in place. Titles and their intros run the full width.

const LINK =
  "text-odin-cream underline decoration-1 underline-offset-4 hover:opacity-70";

const meet = CATEGORIES.find((c) => c.id === "meet-the-new-odin")!;
const previous = CATEGORIES.find((c) => c.id === "previous-customers")!;

/** A section of this page: a hairline that draws across, then the content. */
function Block({
  id,
  label,
  children,
}: {
  id?: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-label={label}
      className="scroll-mt-20 py-[var(--section-y,4rem)] max-lg:py-[var(--section-y-sm,2.5rem)]"
    >
      <Container className="flex flex-col gap-12 max-lg:gap-8">
        <RevealRule />
        {children}
      </Container>
    </section>
  );
}

/** Heading and intro across the full width, then the questions below. */
function FaqBlock({
  id,
  title,
  intro,
  questions,
}: {
  id: string;
  title: string;
  intro: ReactNode;
  questions: Question[];
}) {
  return (
    <Block id={id} label={title}>
      <div className="flex flex-col gap-10 max-lg:gap-8">
        <div className="flex flex-col gap-5">
          <RevealLines as="h2" className={MID} lines={[title]} />
          <RevealFade i={2} className={`${BODY} flex flex-col gap-3`}>
            {intro}
          </RevealFade>
        </div>
        <ul className="flex flex-col border-b border-olive-grey-line">
          {questions.map((q, i) => (
            <RevealFade
              as="li"
              key={q.id}
              i={i}
              className="border-t border-olive-grey-line"
            >
              {/* Native disclosure: works without JS; opens with a short height transition where supported. */}
              <details id={q.id} className="ownership-faq group scroll-mt-24">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-odin-cream max-lg:py-5 [&::-webkit-details-marker]:hidden">
                  <span className={SMALL}>{q.q}</span>
                  <svg
                    aria-hidden
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    className="mt-1 shrink-0 text-odin-cream transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  >
                    <path d="M9 3v12M3 9h12" />
                  </svg>
                </summary>
                <div className="pb-8 max-lg:pb-6">
                  <Answer blocks={q.a} />
                </div>
              </details>
            </RevealFade>
          ))}
        </ul>
      </div>
    </Block>
  );
}

/** The new ownership FAQs and support for previous customers, after Michael's note. */
export function OwnershipFaqs() {
  return (
    <>
      <FaqBlock
        id="new-ownership"
        title={meet.title}
        questions={meet.questions}
        intro={
          <>
            <p>{INTRO}</p>
            <p>{LEAD}</p>
            <p>
              Affected by the previous ODIN business?{" "}
              <a href="#previous-customers" className={LINK}>
                Jump to support for previous customers
              </a>
            </p>
          </>
        }
      />
      <FaqBlock
        id="previous-customers"
        title={previous.title}
        questions={previous.questions}
        intro={<p>{previous.intro}</p>}
      />
    </>
  );
}

/** "Need to Get in Touch?": the launch page's last section, with a button to the Contact Us page. */
export function GetInTouch() {
  return (
    <Block label="Need to get in touch?">
      <div className="flex flex-col gap-10 max-lg:gap-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <RevealLines
            as="h2"
            className={MID}
            lines={["Need to Get in Touch?"]}
          />
          <RevealFade i={2} className="max-sm:w-full">
            <Link
              href="/contact"
              className="text-label-md inline-flex min-h-12 items-center gap-2 rounded-full bg-odin-cream px-7 py-3 text-odin-grey transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-odin-cream max-sm:w-full max-sm:justify-center"
            >
              Contact Us
              <svg
                aria-hidden
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <path
                  d="M2.5 7h9M8 3.5 11.5 7 8 10.5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </RevealFade>
        </div>
        <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
          <RevealFade className="flex flex-col gap-4 rounded-[12px] bg-ink-raised p-8 max-lg:p-6">
            <p className={`${LABEL} text-muted-on-dark`}>New purchases</p>
            <p className={BODY}>
              For questions about a new purchase, delivery or warranty, contact
              our Australian customer care team.
            </p>
            <p className={`${BODY} mt-auto`}>
              <a
                href={`tel:${PHONE.replace(/ /g, "")}`}
                className={`${LINK} whitespace-nowrap`}
              >
                {PHONE}
              </a>{" "}
              ·{" "}
              <Link href="/contact" className={LINK}>
                Send us a message
              </Link>
            </p>
          </RevealFade>
          <RevealFade
            i={1}
            className="flex flex-col gap-4 rounded-[12px] bg-ink-raised p-8 max-lg:p-6"
          >
            <p className={`${LABEL} text-muted-on-dark`}>
              Previous ODIN business
            </p>
            <p className={BODY}>
              For matters relating to a purchase from the previous ODIN
              business, please use our dedicated customer assistance pathway.
            </p>
            <p className={`${BODY} mt-auto`}>
              <Link href={CONTACT_PREVIOUS_CUSTOMER} className={LINK}>
                Request previous customer assistance
              </Link>
            </p>
          </RevealFade>
        </div>
      </div>
    </Block>
  );
}
